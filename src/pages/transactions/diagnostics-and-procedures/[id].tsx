/*
 * Created Date: March 6th 2025, 3:41:18 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 10th 2025, 5:56:33 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticRequestLayout from '@/components/layouts/diagnostics-and-services/DiagnosticRequestLayout'
import MultipleDiagnosticRequestLayout from '@/components/layouts/diagnostics-and-services/MultitpleDiagnosticRequestLayout'
import LoadingSpinner from '@/components/ui/custom/LoadingSpinner'
import {
  getCxiDiagnosticChargeSlips,
  getDiagnosticsOrderDetails,
  getDiagnosticsOrderDetailsByReferenceId,
} from '@/services/diagnosticService'
import { useMultipleRequestStore } from '@/state/useMultipleRequestStore'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  APPOINTMENT_CATEGORY,
  APPOINTMENT_STATUS,
  DATETIME_FORMAT,
  GENERIC_ERROR_MESSAGE,
  TRANSACTION_SERVICE_TYPE,
} from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

type RequestedDiagnosticsWithDateType = RequestedDiagnosticsType & {
  fullDateTime: Date
}

type SortedAppointmentType = RequestedDiagnosticsWithDateType

const DiagnosticsAndProcedureDetailsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const serviceRequestId: string = router.query.id as string
  const [appointment, setAppointment] = useState<AppointmentType>()
  const [allApptRequest, setAllApptRequest] =
    useState<GetDiagnosticRequestOrderResponseType>()
  const [requestedDiagnostics, setRequestedDiagnostics] = useState<
    RequestedDiagnosticsType[]
  >([])
  const [approvedDiagnostics, setApprovedDiagnostics] = useState<
    RequestedDiagnosticsType[]
  >([])
  const [siteDescription, setSiteDescription] = useState<string>()
  const [siteCode, setSiteCode] = useState<string>()
  const [hisSiteCode, setHisSiteCode] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [notes, setNotes] = useState<string>('-')
  const [amountPaid, setAmountPaid] = useState<number>(0)
  const [paymentMethod, setPaymentMethod] = useState<string>('')

  const [realStatus, setRealStatus] = useState<string>('')
  const [transactionType, setTransactionType] =
    useState<ProcedureTransactionType>()
  const [referenceIdValue, setReferenceIdValue] = useState<string>('')

  //TODO: to be changed to setIsShowMultpleRequest when multiple order is needed
  const [isShowMultpleRequest] = useState<boolean>(false)
  const { setRequestingNumber, removeRequestingNumber } =
    useMultipleRequestStore()
  const [chargeSlips, setChargeSlips] = useState<ChargeSlipDataType[]>([])

  const sortRequestedDiagnostics = (
    data: RequestedDiagnosticsType[],
  ): SortedAppointmentType | null => {
    const now: Date = new Date()

    const appointments: RequestedDiagnosticsWithDateType[] = data.map(item => {
      const dateStr: string = item.appointmentDate?.split('T')[0] ?? ''
      const timeStr: string = item.appointmentTimeSlot?.startTime || ''
      const fullDateTime: Date = new Date(`${dateStr}T${timeStr}`)
      return { ...item, fullDateTime }
    })

    // Find the next upcoming appointment
    const futureAppointments: SortedAppointmentType[] = appointments
      .filter(item => item.fullDateTime > now)
      .sort((a, b) => a.fullDateTime.getTime() - b.fullDateTime.getTime())

    if (futureAppointments.length) {
      return futureAppointments[0]
    }

    // If no upcoming, return the most recent past appointment
    const pastAppointments: SortedAppointmentType[] = appointments
      .filter(item => item.fullDateTime <= now)
      .sort((a, b) => b.fullDateTime.getTime() - a.fullDateTime.getTime())

    return pastAppointments.length ? pastAppointments[0] : null
  }

  useEffect(() => {
    if (!router.isReady || !serviceRequestId) {
      return
    }

    const fetchRequestDetails = async () => {
      const response: GetDiagnosticOrderResponseType =
        await getDiagnosticsOrderDetails(serviceRequestId)
      removeRequestingNumber()
      if (response.data) {
        const { data } = response
        const locationDescription: string =
          data.clinicLocation.description ?? '-'
        setTransactionType(data.transactionType)
        setReferenceIdValue(data.referenceId)

        const status: string = capitalize(data.status)
        setRealStatus(status)

        const rawDate: string | undefined = sortRequestedDiagnostics(
          data.requestedDiagnostics,
        )?.appointmentDate
        let appointmentDate: Date = new Date()
        if (rawDate) {
          appointmentDate = new Date(rawDate)
        }
        const appointmentTimeSlot: AppointmentTimeSlotType | null | undefined =
          sortRequestedDiagnostics(
            data.requestedDiagnostics,
          )?.appointmentTimeSlot

        setAppointment({
          id: serviceRequestId,
          title: APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES,
          serviceType: TRANSACTION_SERVICE_TYPE.DiagnosticsAndProcedures,
          status:
            status === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT
              ? APPOINTMENT_STATUS.PENDING_PAYMENT
              : status,
          provider: {
            name: locationDescription,
          },
          date: formatDateTime(
            appointmentDate,
            DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
          ),
          time: `${convertMilitaryTimeString(appointmentTimeSlot?.startTime)} - ${convertMilitaryTimeString(appointmentTimeSlot?.endTime)}`,
          requestNumber: data.requestNumber,
        })
        setRequestedDiagnostics([...data.requestedDiagnostics])
        setApprovedDiagnostics([...data.approvedDiagnostics])
        setSiteDescription(locationDescription)
        setSiteCode(data.clinicLocation.siteCode ?? '-')
        setHisSiteCode(data.clinicLocation.hisSiteCode ?? '')
        setNotes(data.notes || '-')
        setAmountPaid(data.amountToPay || 0)
        setPaymentMethod(data.paymentMethod || '')

        const otherRequest = await getDiagnosticsOrderDetailsByReferenceId(
          data.referenceId,
        )
        setAllApptRequest(otherRequest)

        // Collect all request numbers
        setRequestingNumber(data.requestNumber)

        if (
          status === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT ||
          status === APPOINTMENT_STATUS.PAYMENT_SUCCESS
        ) {
          fetchChargeSlips(Number(serviceRequestId))
        }
      }
      setIsLoading(false)
    }

    const fetchChargeSlips = async (requestId: number) => {
      try {
        const { data } = await getCxiDiagnosticChargeSlips(requestId)
        setChargeSlips(data ?? [])

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        console.error(
          'Error fetching charge slips: ',
          error?.message ?? GENERIC_ERROR_MESSAGE,
        )
      }
    }

    fetchRequestDetails()
  }, [router.isReady, serviceRequestId])

  /* TODO: Uncomment when multiple request is needed
  const handleShowAllRequest = async () => {
    setIsLoading(true)

    setIsShowMultpleRequest(true)
    delay(() => {
      setIsLoading(false)
    }, 1000)
  }*/

  const schedulesCount = useMemo(() => {
    let count = 0
    const walkIn = allApptRequest?.data?.walkIn
    const withAppt = allApptRequest?.data?.withAppointment?.data

    const diagnosticScheduleCountStatuses = [
      'Approved (Pending Payment)',
      'pending payment',
    ]
    if (
      walkIn?.requestNumber.trim() !== '' &&
      diagnosticScheduleCountStatuses.includes(walkIn?.status ?? '')
    ) {
      count += 1
    }

    if (!diagnosticScheduleCountStatuses.includes(withAppt?.status ?? ''))
      return count

    const totalWithApptSchedules =
      withAppt?.requestedDiagnostics?.reduce(
        (total, dept) => total + (dept.departmentServices?.length || 0),
        0,
      ) || 0

    count += totalWithApptSchedules

    return Math.max(0, count - 1)
  }, [allApptRequest])

  const handleBackButtonClick = () => {
    removeRequestingNumber()
    router.back()
  }

  return (
    <ContentContainer
      title="Diagnostics and Procedures"
      hasTitleButton={false}
      onBack={handleBackButtonClick}>
      {!isLoading && appointment ? (
        !isShowMultpleRequest ? (
          <>
            {/* TODO: Uncomment when multiple request is needed
             {schedulesCount > 1 && (
              <div
                onClick={handleShowAllRequest}
                className="text-blue-500 underline hover:text-blue-700 text-sm cursor-pointer">
                Show all other request details
              </div>
            )} */}
            <DiagnosticRequestLayout
              appointment={appointment}
              requestedDiagnostics={[...requestedDiagnostics]}
              approvedDiagnostics={[...approvedDiagnostics]}
              transactionType={transactionType}
              schedulesCount={schedulesCount}
              referenceId={referenceIdValue}
              amountPaid={amountPaid}
              hisSiteCode={hisSiteCode}
              realStatus={realStatus}
              paymentMethod={paymentMethod}
              siteDescription={siteDescription}
              siteCode={siteCode}
              notes={notes}
              chargeSlips={chargeSlips}
            />
          </>
        ) : (
          <MultipleDiagnosticRequestLayout
            requests={allApptRequest}
            serviceRequestId={serviceRequestId}
          />
        )
      ) : (
        <LoadingSpinner />
      )}
    </ContentContainer>
  )
}

export default DiagnosticsAndProcedureDetailsPage
