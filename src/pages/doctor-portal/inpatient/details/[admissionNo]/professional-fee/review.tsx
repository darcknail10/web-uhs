/*
 * Created Date: July 7th 2025, 5:42:44 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ProfessionalFeeAmountSummaryCard from '@/components/ui/card/ProfessionalFeeAmountSummaryCard'
import ProfessionalFeePatientSummaryCard from '@/components/ui/card/ProfessionalFeePatientSummaryCard'
import ProfessionalFeePayVenueNotesCard from '@/components/ui/card/ProfessionalFeePayVenueNotesCard'
import GenericModal from '@/components/ui/modal/GenericModal'
import {
  DOCTOR_PORTAL_URL,
  PAY_VENUE,
  PAY_VENUE_OPTIONS,
  PAY_VENUE_SCREEN_CONTEXT,
} from '@/fixtures/doki'
import ProfessionalFeeSummaryAvatar from '@/public/images/pay-venue/pf_summary.svg'
import {
  saveProfessionalFee,
  updateProfessionalFee,
} from '@/services/inpatientService'
import useInPatientStore from '@/state/useInPatientStore'
import { GENERIC_ERROR_MESSAGE, NO, YES } from '@/utils/fixtures'
import { getInsurance } from '@/utils/inpatient'
import { stringCurrencyToNumeric, yesNoToBool } from '@/utils/stringHelper'

const InpatientPFReviewPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { inPatientData, inPatientPFData } = useInPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isSuccessModal, setIsSuccessModal] = useState<boolean>(false)

  useEffect(() => {
    if (!inPatientPFData || !inPatientData) {
      router.back()
    }
  }, [inPatientPFData, inPatientData, router])

  const isPFAdd: boolean =
    inPatientData?.doctor_prof_fee === 0 && inPatientData?.payvenue === null

  const handleSubmit = async () => {
    setIsLoading(true)

    const numericAmount: number =
      stringCurrencyToNumeric(inPatientPFData?.amount ?? '0') ?? 0

    const isForcedPhilhealthOnly: boolean =
      inPatientPFData?.payVenue === PAY_VENUE.PERSONAL_PHILHEALTH &&
      numericAmount === 0

    const finalPayVenue: string = isForcedPhilhealthOnly
      ? PAY_VENUE.PHILHEALTH_ONLY.replace(/\d+/g, '')
      : (inPatientPFData?.payVenue ?? '')

    const selectedPayVenueLabel: string = isForcedPhilhealthOnly
      ? (PAY_VENUE_OPTIONS.find(
          option => option.value === PAY_VENUE.PHILHEALTH_ONLY,
        )?.label ?? '')
      : (PAY_VENUE_OPTIONS.find(
          option => option.value === inPatientPFData?.payVenue,
        )?.label ?? '')

    const payload: SaveProfessionalFeeRequestType = {
      admission_no: admissionNo,
      doctor_status_code: inPatientData?.doctor_status_code ?? '',
      doctor_prof_fee: isForcedPhilhealthOnly ? 0 : numericAmount,
      is_vat: inPatientPFData?.isVat ? YES : NO,
      selected_payvenue: selectedPayVenueLabel,
      payvenue: finalPayVenue,
      site: inPatientData?.site ?? '',
      room_no: inPatientData?.room_no ?? '',
      old_prof_fee: inPatientData?.doctor_prof_fee ?? 0,
    }

    const apiHandle = isPFAdd ? saveProfessionalFee : updateProfessionalFee

    try {
      const { is_success, data } = await apiHandle(payload)
      if (is_success) {
        setIsSuccessModal(true)
      } else {
        toast.error(data)
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(
        `${GENERIC_ERROR_MESSAGE} during ${isPFAdd ? 'saving' : 'updating'} of professional fee`,
      )
      console.error(
        `${isPFAdd ? 'Saving' : 'Updating'} Professional Fee error: `,
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuccessModalClose = () => {
    setIsSuccessModal(false)
    router.replace(`${DOCTOR_PORTAL_URL.INPATIENT_DETAILS}/${admissionNo}`)
  }

  return (
    <>
      <ContentContainer
        title="Professional Fee"
        hasTitleButton={false}
        contentClassName="!bg-transparent !px-0">
        <div className="flex gap-5">
          <div className="flex flex-col gap-5 w-2/ items-center">
            <Image
              src={ProfessionalFeeSummaryAvatar}
              width={300}
              height={300}
              alt="Professional Fee Summary Banner"
              priority
            />
          </div>
          <div className="w-3/5 space-y-5">
            <ProfessionalFeePatientSummaryCard
              lastName={inPatientData?.last_name ?? ''}
              middleName={inPatientData?.middle_name ?? ''}
              firstName={inPatientData?.first_name ?? ''}
              forDischargeDateTime={
                inPatientData?.for_discharge_date_time ?? ''
              }
              managedFrom={inPatientData?.manage_from ?? ''}
              managedTo={inPatientData?.manage_to ?? ''}
              site={inPatientData?.site ?? ''}
              admissionDate={inPatientData?.admission_date ?? ''}
              roomNo={inPatientData?.room_no ?? ''}
              isSenior={yesNoToBool(inPatientData?.is_senior ?? '')}
              isPWD={yesNoToBool(inPatientData?.is_pwd ?? '')}
              insurance={
                getInsurance({
                  insurance_company: inPatientData?.insurance_company ?? null,
                  insurance_hmo: inPatientData?.insurance_hmo ?? null,
                  insurance_others: inPatientData?.insurance_others ?? null,
                }) ?? ''
              }
              isCardCollapsed={false}
              layout="inpatient"
            />

            <ProfessionalFeeAmountSummaryCard
              amount={inPatientPFData?.amount ?? '0'}
              isVat={inPatientPFData?.isVat ?? false}
              payVenue={inPatientPFData?.payVenue ?? ''}
            />

            <ProfessionalFeePayVenueNotesCard
              payVenue={inPatientPFData?.payVenue ?? ''}
              amount={
                stringCurrencyToNumeric(inPatientPFData?.amount ?? '0') ?? 0
              }
              isSenior={inPatientPFData?.isSenior ?? false}
              addVAT={inPatientPFData?.isVat ?? false}
              screen={
                PAY_VENUE_SCREEN_CONTEXT.REVIEW as ProfessioFeeScreenContext
              }
            />

            <Card className="w-full">
              <CardContent className="p-4">
                <Button
                  className="h6-bold capitalize w-full"
                  disabled={isLoading}
                  onClick={handleSubmit}>
                  Submit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </ContentContainer>

      <GenericModal
        open={isSuccessModal}
        onOpenChange={handleSuccessModalClose}
        title="Success"
        content={
          isPFAdd
            ? 'Thank you Dok! You have successfully SAVED your Professional Fee.'
            : 'You have successfully UPDATED your Professional Fee.'
        }
        confirmText="Okay"
        confirm={handleSuccessModalClose}
      />
    </>
  )
}

export default InpatientPFReviewPage
