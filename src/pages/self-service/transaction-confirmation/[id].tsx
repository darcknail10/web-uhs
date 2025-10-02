/*
 * Created Date: April 28th 2025, 8:26:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 1st 2025, 2:55:19 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticsBookingNotes from '@/components/layouts/self-services/diagnostics/DiagnosticsBookingNotes'
import DiagnosticsBookingPaymentDetails from '@/components/layouts/self-services/diagnostics/DiagnosticsBookingPaymentDetails'
import TransactionConfirmationContainer from '@/components/layouts/self-services/transaction-confirmation/TransactionConfirmationContainer'
import DiagnosticsBookingAccordion from '@/components/ui/accordion/DiagnosticsBookingAccordion'
import WithAppointmentDiagosticsBookingAccordion from '@/components/ui/accordion/WithAppointmentDiagosticsBookingAccordion'
import LoadingSpinner from '@/components/ui/custom/LoadingSpinner'
import { generateStatusAfterPayment } from '@/lib/utils'
import DoctorIcon from '@/public/icons/self-service/attending-physician.svg'
import AppointmentIcon from '@/public/icons/self-service/circle-calendar.svg'
import LocationIcon from '@/public/images/self-services/pickup-location-icon.png'
import { getDiagnosticsOrderDetailsNew } from '@/services/diagnosticService'
import { formatAppointmentDate, formatDateTime } from '@/utils/datetimeHelper'
import {
  APPOINTMENT_STATUS,
  DATETIME_FORMAT,
  INFORMATION_LABEL,
  PAGE_HEADER,
  PAGE_URL,
  ProcedureTransactionType,
} from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

const TransactionConfirmation = (): ReactNode => {
  const router: NextRouter = useRouter()
  const referenceId: string = router.query.id as string
  const {
    from,
    success,
    transactionType: successTransactionType,
  } = router.query
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [walkinData, setWalkinData] =
    useState<GetDiagnosticOrderDataType | null>(null)
  const [withAppointmentData, setWithAppointmentData] =
    useState<GetDiagnosticOrderNewDataType | null>(null)

  useEffect(() => {
    if (!router.isReady || !referenceId) {
      return
    }

    const fetchData = async () => {
      const response: GetDiagnosticOrderNewResponseType =
        await getDiagnosticsOrderDetailsNew(referenceId)

      if (response.data?.walkIn) {
        setWalkinData({
          ...response.data.walkIn,
        })
      }

      if (response.data?.withAppointment) {
        setWithAppointmentData({
          ...response.data.withAppointment,
        })
      }

      setIsLoading(false)
    }

    fetchData()
  }, [router.isReady, referenceId])

  const generateWithAppointmentDisplayStatus = (): string => {
    if (successTransactionType === ProcedureTransactionType.WithAppointment) {
      return generateStatusAfterPayment(
        withAppointmentData?.data[0].status ?? '',
        from as string,
        success as string,
      )
    }

    if (withAppointmentData?.data && withAppointmentData.data.length > 0) {
      return withAppointmentData.data[0].status ?? ''
    }

    return ''
  }

  const generateDisplayDoctor = (
    data: GetDiagnosticOrderDataType | GetDiagnosticOrderNewDataType | null,
    transactionType?: string,
  ): string => {
    if (!data) return '-'

    if (transactionType && data.walkInReferringDoctor) {
      return capitalize(data.walkInReferringDoctor)
    }

    if (data.requestingDoctor) {
      return capitalize(data.requestingDoctor)
    }

    return '-'
  }

  // Walk-In Appointments Information
  const appointmentDate: Date =
    walkinData?.appointmentDate && walkinData?.appointmentTimeSlot
      ? formatAppointmentDate(
          walkinData?.appointmentDate,
          walkinData.appointmentTimeSlot.startTime,
          walkinData.appointmentTimeSlot.endTime,
        ).appointmentStartDate
      : new Date()
  const walkinAppointmentDate: string = `${formatDateTime(
    appointmentDate,
    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
  )} (${formatDateTime(
    appointmentDate,
    DATETIME_FORMAT.HOUR_12_WITH_LEADING_ZERO,
  )})`
  const walkinTransactionDate: Date = walkinData?.transactionDate
    ? new Date(walkinData?.transactionDate)
    : new Date()
  const formattedWalkinTransactionDate: string = `${formatDateTime(
    walkinTransactionDate,
    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
  )} (${formatDateTime(
    walkinTransactionDate,
    DATETIME_FORMAT.HOUR_12_WITH_LEADING_ZERO,
  )})`

  const walkinInformationList: IDiagnosticInfoProps[] = [
    {
      imageSource: LocationIcon,
      label: INFORMATION_LABEL.CLINIC_LOCATION,
      value: walkinData?.clinicLocation?.description ?? '',
    },
    {
      imageSource: DoctorIcon,
      label: INFORMATION_LABEL.REQUESTING_DOCTOR,
      value: generateDisplayDoctor(walkinData, walkinData?.transactionType),
    },
    {
      imageSource: AppointmentIcon,
      label: INFORMATION_LABEL.APPOINTMENT_DATE,
      value: walkinAppointmentDate,
    },
  ]

  // With Appointment Information
  const informationList: IDiagnosticInfoProps[] = [
    {
      imageSource: LocationIcon,
      label: INFORMATION_LABEL.CLINIC_LOCATION,
      value: withAppointmentData?.clinicLocation?.description ?? '',
    },
    {
      imageSource: DoctorIcon,
      label: INFORMATION_LABEL.REQUESTING_DOCTOR,
      value: generateDisplayDoctor(withAppointmentData),
    },
  ]
  const transactionDate: Date =
    withAppointmentData?.data && withAppointmentData?.data[0]?.transactionDate
      ? new Date(withAppointmentData?.data[0]?.transactionDate)
      : new Date()
  const formattedTransactionDate: string = `${formatDateTime(
    transactionDate,
    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
  )} (${formatDateTime(
    transactionDate,
    DATETIME_FORMAT.HOUR_12_WITH_LEADING_ZERO,
  )})`
  const withAppointmentDisplayStatus: string =
    generateWithAppointmentDisplayStatus()

  return (
    <ContentContainer
      title={PAGE_HEADER.TRANSACTION_CONFIRMATION}
      hasTitleButton={false}
      className="max-w-[560px]"
      onBack={() => router.push(PAGE_URL.HOME)}>
      {/* Walk-In Transaction */}
      {!isLoading && walkinData && (
        <TransactionConfirmationContainer
          title={PAGE_HEADER.WALKIN_TRANSACTION}
          status={
            successTransactionType === ProcedureTransactionType.WalkIn
              ? generateStatusAfterPayment(
                  walkinData?.status ?? '',
                  from as string,
                  success as string,
                )
              : (walkinData?.status ?? '')
          }
          clinicLocation={walkinData?.clinicLocation.description ?? ''}
          informationList={walkinInformationList}
          requestNumber={walkinData?.requestNumber}
          transactionDate={formattedWalkinTransactionDate}
          withFooter={
            withAppointmentData?.data && withAppointmentData.data.length > 0
              ? false
              : true
          }>
          <DiagnosticsBookingAccordion
            mode="Requested"
            procedureList={walkinData?.requestedDiagnostics || []}
          />

          {(walkinData?.approvedDiagnostics?.length ?? 0) > 0 && (
            <DiagnosticsBookingAccordion
              mode="Approved"
              procedureList={walkinData?.approvedDiagnostics || []}
            />
          )}

          <DiagnosticsBookingNotes notes={walkinData?.notes || '-'} />
          <DiagnosticsBookingPaymentDetails
            amount={walkinData?.amountToPay ?? 0}
            paymentMethod={walkinData?.paymentMethod ?? ''}
            status={walkinData?.status ?? ''}
          />
        </TransactionConfirmationContainer>
      )}

      {/* With Appointment Transaction */}
      {!isLoading &&
        withAppointmentData?.data &&
        withAppointmentData.data.length > 0 && (
          <TransactionConfirmationContainer
            title={PAGE_HEADER.WITH_APPOINTMENT}
            status={withAppointmentDisplayStatus}
            clinicLocation={
              withAppointmentData.clinicLocation.description ?? ''
            }
            informationList={informationList}
            transactionDate={formattedTransactionDate}
            withCopy={false}>
            {withAppointmentData.data?.length > 0 && (
              <WithAppointmentDiagosticsBookingAccordion
                mode="Requested"
                data={withAppointmentData.data}
              />
            )}
            {withAppointmentDisplayStatus !==
              APPOINTMENT_STATUS.PENDING_CONFIRMATION &&
              withAppointmentData?.data?.filter(
                item => item.approvedDiagnostics.length > 0,
              ).length > 0 && (
                <WithAppointmentDiagosticsBookingAccordion
                  mode="Approved"
                  data={withAppointmentData.data}
                />
              )}
            <DiagnosticsBookingNotes
              notes={withAppointmentData?.data[0]?.notes || '-'}
            />
            <DiagnosticsBookingPaymentDetails
              amount={
                withAppointmentData?.data?.reduce(
                  (partialSum, item) => partialSum + item.amountToPay,
                  0,
                ) ?? 0
              }
              paymentMethod={
                withAppointmentData?.data.find(
                  (item: GetDiagnosticOrderType) => item.paymentMethod,
                )?.paymentMethod ?? ''
              }
              status={withAppointmentData?.data[0]?.status ?? ''}
            />
          </TransactionConfirmationContainer>
        )}

      {isLoading && <LoadingSpinner />}
    </ContentContainer>
  )
}

export default TransactionConfirmation
