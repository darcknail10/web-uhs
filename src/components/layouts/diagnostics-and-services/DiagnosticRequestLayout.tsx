/*
 * Created Date: June 6th 2025, 3:41:18 pm
 * Author: Joshua R (jramos@yondu.com)
 * Last Modified: June 20th 2025, 7:08:30 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC, JSX, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import AppointmentSettingCard from '@/components/ui/card/AppointmentSettingCard'
import BillingCard from '@/components/ui/card/BillingCard'
import ChargeSlipCard from '@/components/ui/card/ChargeSlipCard'
import ContactDetailsCard from '@/components/ui/card/ContactDetailsCard'
import DiagnosticsAndProceduresBookingCard from '@/components/ui/card/DiagnosticsAndProceduresBookingCard'
import DiagnosticsOrderSummaryCard from '@/components/ui/card/DiagnosticsOrderSummaryCard'
import NotesCard from '@/components/ui/card/NotesCard'
import PaymentMethodCard from '@/components/ui/card/PaymentMethodCard'
import SelectPaymentMethodCard from '@/components/ui/card/SelectPaymentMethodCard'
import WithAppointmentDiagnosticsAndProceduresBookingCard from '@/components/ui/card/WithAppointmentDiagnosticsAndProceduresBookingCard'
import PaymentMethodModal from '@/components/ui/modal/PaymentMethodModal'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import { setDiagnosticsPaymentMethod } from '@/services/diagnosticService'
import { getUserProfile } from '@/services/userProfileService'
import useAccountPayment from '@/state/useAccountPayment'
import useAuthStore from '@/state/useAuthStore'
import { useMultipleRequestStore } from '@/state/useMultipleRequestStore'
import {
  APPOINTMENT_STATUS,
  DxPaymentMethod,
  INITIATED_FROM,
  MODE_OF_PAYMENT,
  PAGE_URL,
  PAYMENT_DESCRIPTION,
} from '@/utils/fixtures'
import { removeTrailingCountryCodeOnMobile } from '@/utils/stringHelper'

interface DiagnosticRequestLayoutProps {
  appointment: AppointmentType
  requestedDiagnostics: RequestedDiagnosticsType[]
  approvedDiagnostics: RequestedDiagnosticsType[]
  transactionType?: string
  schedulesCount: number
  referenceId: string
  amountPaid: number
  hisSiteCode: string
  realStatus: string
  paymentMethod: string
  siteDescription?: string
  siteCode?: string
  notes: string
  chargeSlips: ChargeSlipDataType[]
}

const DiagnosticRequestLayout: FC<DiagnosticRequestLayoutProps> = ({
  appointment,
  requestedDiagnostics,
  approvedDiagnostics,
  transactionType,
  schedulesCount,
  referenceId,
  amountPaid,
  hisSiteCode,
  realStatus,
  paymentMethod,
  siteDescription,
  siteCode,
  notes,
  chargeSlips,
}): JSX.Element => {
  const {
    setPatientNo,
    setPatientName,
    setAccountNo,
    setReferenceId,
    setServiceRequestId,
    setReceivedFrom,
    setDescription,
    setOfficialReceiptTo,
    setContactNo,
    setAmount,
    setModePayment,
    setSite,
    setInitiatedFrom,
  } = useAccountPayment(state => state)
  const { requestingNumbers, requestingNumberString } =
    useMultipleRequestStore()
  const [isSelectPaymentMethodOpen, setIsSelectPaymentMethodOpen] =
    useState<boolean>(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | null
  >(null)

  const router: NextRouter = useRouter()
  const serviceRequestId: string = router.query.id as string
  const user: UserType | null = useAuthStore(state => state.user)

  const handlePayAndConfirm = async () => {
    if (selectedPaymentMethod) {
      try {
        // online payment method
        if (selectedPaymentMethod === DxPaymentMethod.OTA.toString()) {
          const patientId: string = user?.patientId ?? ''
          const userDetails: UserProfileResponseType = await getUserProfile({
            userID: patientId,
          })

          setPatientNo(patientId)
          setPatientName(
            userDetails
              ? `${userDetails.last_Name}, ${userDetails.first_Name} ${userDetails.suffix || ''} ${userDetails.middle_Name}`
              : '',
          )
          setAccountNo(requestingNumberString())
          setReferenceId(referenceId)
          setServiceRequestId(serviceRequestId)
          setDescription(PAYMENT_DESCRIPTION.HOSPITAL_BILL)
          setAmount(amountPaid)
          setModePayment(MODE_OF_PAYMENT.ONLINE_METHOD)
          setContactNo({
            countryCode: PH_COUNTRY_CODE,
            number: user?.mobileNumber
              ? removeTrailingCountryCodeOnMobile(user?.mobileNumber)
              : '',
          })
          setOfficialReceiptTo(user?.patientName ?? '')
          setReceivedFrom(user?.patientName ?? '')
          setSite(hisSiteCode)
          setInitiatedFrom(INITIATED_FROM.DIAGNOSTICS)

          router.push(PAGE_URL.E_SOA_DETAILS)
        } else {
          // Over-the-counter and Letter of Authorization Payment Method
          await setDiagnosticsPaymentMethod(
            requestingNumbers,
            Number(selectedPaymentMethod),
          )
          router.push(
            `${PAGE_URL.TRANSACTION_CONFIRMATION_REQUEST}/${serviceRequestId}`,
          )
        }
      } catch (error) {
        console.error('Set Diagnostics Payment method error:', error)
      }
    }
  }

  const onSelectPaymentMethod = (value: string) => {
    setSelectedPaymentMethod(value)
  }

  return (
    <div className="transaction-details">
      <div className="col-span-2">
        <AppointmentCard
          {...appointment}
          additionalSchedules={schedulesCount}
          schedulePosBottom={false}
          showButton={false}
          className=" hover:border-disabled"
          contentClassName="w-full !cursor-default"
        />
      </div>

      {transactionType === 'walkin' ? (
        <DiagnosticsAndProceduresBookingCard
          mode={'Requested'}
          procedureList={requestedDiagnostics}
          paymentMethod={paymentMethod}
          referenceId={referenceId}
        />
      ) : (
        <WithAppointmentDiagnosticsAndProceduresBookingCard
          mode={'Requested'}
          procedureList={requestedDiagnostics}
          paymentMethod={paymentMethod}
          referenceId={referenceId}
        />
      )}

      {realStatus !== APPOINTMENT_STATUS.PENDING_CONFIRMATION &&
        (transactionType === 'walkin' ? (
          <DiagnosticsAndProceduresBookingCard
            mode={'Approved'}
            procedureList={approvedDiagnostics}
            status={realStatus}
            paymentMethod={paymentMethod}
            referenceId={referenceId}
            requestNumber={appointment.requestNumber}
          />
        ) : (
          <WithAppointmentDiagnosticsAndProceduresBookingCard
            mode={'Approved'}
            procedureList={approvedDiagnostics}
            status={realStatus}
            paymentMethod={paymentMethod}
            referenceId={referenceId}
            requestNumber={appointment.requestNumber}
          />
        ))}

      <AppointmentSettingCard
        siteDescription={siteDescription}
        siteCode={siteCode}
      />
      <NotesCard notes={notes} />

      {APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT === realStatus && (
        <DiagnosticsOrderSummaryCard procedureList={approvedDiagnostics} />
      )}

      {chargeSlips.length > 0 &&
        (APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT === realStatus ||
          APPOINTMENT_STATUS.PAYMENT_SUCCESS === realStatus) && (
          <ChargeSlipCard
            requestId={Number(serviceRequestId)}
            chargeSlips={chargeSlips}
          />
        )}

      {realStatus === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT &&
        paymentMethod && <PaymentMethodCard paymentMethod={paymentMethod} />}

      {realStatus === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT &&
        !paymentMethod && (
          <SelectPaymentMethodCard
            onSelectPaymentMethod={() => setIsSelectPaymentMethodOpen(true)}
            selectedPaymentMethod={selectedPaymentMethod}
            onPayAndConfirm={handlePayAndConfirm}
          />
        )}

      {[
        APPOINTMENT_STATUS.COMPLETED,
        APPOINTMENT_STATUS.PAYMENT_SUCCESS,
        APPOINTMENT_STATUS.PAYMENT_FAILED,
      ].includes(realStatus) && (
        <BillingCard
          className="colspan-1"
          amountPaid={amountPaid}
          paymentMethod={paymentMethod}
        />
      )}

      {/* "PAYMENT FAILED" status is always online payment method. */}
      {realStatus === APPOINTMENT_STATUS.PAYMENT_FAILED && (
        <PaymentMethodCard paymentMethod={MODE_OF_PAYMENT.ONLINE_METHOD} />
      )}

      <ContactDetailsCard />

      <PaymentMethodModal
        open={isSelectPaymentMethodOpen}
        onOpenChange={setIsSelectPaymentMethodOpen}
        onSelectPaymentMethod={onSelectPaymentMethod}
      />
    </div>
  )
}
export default DiagnosticRequestLayout
