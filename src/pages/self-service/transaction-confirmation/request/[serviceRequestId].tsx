/*
 * Created Date: June 10th 2025, 1:24:43 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 11th 2025, 3:19:27 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticsBookingNotes from '@/components/layouts/self-services/diagnostics/DiagnosticsBookingNotes'
import DiagnosticsBookingPaymentDetails from '@/components/layouts/self-services/diagnostics/DiagnosticsBookingPaymentDetails'
import TransactionConfirmationContainer from '@/components/layouts/self-services/transaction-confirmation/TransactionConfirmationContainer'
import DiagnosticsBookingAccordion from '@/components/ui/accordion/DiagnosticsBookingAccordion'
import WithAppointmentDiagosticsBookingAccordion from '@/components/ui/accordion/WithAppointmentDiagosticsBookingAccordion'
import { generateStatusAfterPayment } from '@/lib/utils'
import DoctorIcon from '@/public/icons/self-service/attending-physician.svg'
import AppointmentIcon from '@/public/icons/self-service/circle-calendar.svg'
import LocationIcon from '@/public/images/self-services/pickup-location-icon.png'
import { getDiagnosticsOrderDetails } from '@/services/diagnosticService'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  DATETIME_FORMAT,
  INFORMATION_LABEL,
  PAGE_HEADER,
  PAGE_URL,
  ProcedureTransactionType,
} from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

const DiagnosticsRequestTransactionConfirmationPage: React.FC =
  (): ReactNode => {
    const router: NextRouter = useRouter()
    const serviceRequestId: string = router.query.serviceRequestId as string
    const { from, success } = router.query
    const [data, setData] = useState<GetDiagnosticOrderDataType | null>(null)
    const [isWalkin, setIsWalkin] = useState<boolean>(false)
    const [isAppointment, setIsAppoinment] = useState<boolean>(false)

    useEffect(() => {
      if (!router.isReady || !serviceRequestId) {
        return
      }

      const fetchData = async () => {
        const response: GetDiagnosticOrderResponseType =
          await getDiagnosticsOrderDetails(serviceRequestId)
        setData(response.data)

        setIsWalkin(
          response.data?.transactionType === ProcedureTransactionType.WalkIn,
        )
        setIsAppoinment(
          response.data?.transactionType ===
            ProcedureTransactionType.WithAppointment,
        )
      }

      fetchData()
    }, [router.isReady, serviceRequestId])

    const generateTransactionConfirmationTitle = (): string => {
      if (isWalkin) {
        return PAGE_HEADER.WALKIN_TRANSACTION
      }

      if (isAppointment) {
        return PAGE_HEADER.WITH_APPOINTMENT
      }

      return '...'
    }

    const formatDateTimeValues = (dateString?: string): string => {
      const formatDate: Date = dateString ? new Date(dateString) : new Date()
      return `${formatDateTime(
        formatDate,
        DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
      )} (${formatDateTime(
        formatDate,
        DATETIME_FORMAT.HOUR_12_WITH_LEADING_ZERO,
      )})`
    }

    const informationList: IDiagnosticInfoProps[] = [
      {
        imageSource: LocationIcon,
        label: INFORMATION_LABEL.CLINIC_LOCATION,
        value: data?.clinicLocation?.description ?? '',
      },
      {
        imageSource: DoctorIcon,
        label: INFORMATION_LABEL.REQUESTING_DOCTOR,
        value: capitalize(data?.requestingDoctor ?? ''),
      },
    ]

    if (isWalkin) {
      informationList.push({
        imageSource: AppointmentIcon,
        label: INFORMATION_LABEL.APPOINTMENT_DATE,
        value: formatDateTimeValues(data?.appointmentDate),
      })
    }

    if (!data) {
      return
    }

    return (
      <ContentContainer
        title={PAGE_HEADER.TRANSACTION_CONFIRMATION}
        hasTitleButton={false}
        className="max-w-[560px]"
        onBack={() => router.push(PAGE_URL.HOME)}>
        <TransactionConfirmationContainer
          title={generateTransactionConfirmationTitle()}
          status={generateStatusAfterPayment(
            data?.status ?? '',
            from as string,
            success as string,
          )}
          clinicLocation={data?.clinicLocation.description ?? ''}
          informationList={informationList}
          requestNumber={isWalkin ? data?.requestNumber : undefined}
          transactionDate={formatDateTimeValues(data?.transactionDate)}
          withCopy={isWalkin}>
          {isWalkin ? (
            <DiagnosticsBookingAccordion
              mode="Requested"
              procedureList={data?.requestedDiagnostics || []}
            />
          ) : (
            <WithAppointmentDiagosticsBookingAccordion
              mode="Requested"
              data={[{ ...data }] as GetDiagnosticOrderType[]}
            />
          )}

          {(data?.approvedDiagnostics?.length ?? 0) > 0 &&
            (isWalkin ? (
              <DiagnosticsBookingAccordion
                mode="Approved"
                procedureList={data?.approvedDiagnostics || []}
              />
            ) : (
              <WithAppointmentDiagosticsBookingAccordion
                mode="Approved"
                data={[{ ...data }] as GetDiagnosticOrderType[]}
              />
            ))}

          <DiagnosticsBookingNotes notes={data?.notes || '-'} />
          <DiagnosticsBookingPaymentDetails
            amount={data?.amountToPay ?? 0}
            paymentMethod={data?.paymentMethod ?? ''}
            status={data?.status ?? ''}
          />
        </TransactionConfirmationContainer>
      </ContentContainer>
    )
  }

export default DiagnosticsRequestTransactionConfirmationPage
