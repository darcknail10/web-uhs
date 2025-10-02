/*
 * Created Date: July 14th 2025, 11:09:25 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: August 30th 2025, 3:24:55 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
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
import useERPatientStore from '@/state/useERPatientStore'
import { GENERIC_ERROR_MESSAGE, NO, YES } from '@/utils/fixtures'
import { stringCurrencyToNumeric } from '@/utils/stringHelper'

const ERPatientPFReviewPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { erPatientData, erPatientPFData } = useERPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isSuccessModal, setIsSuccessModal] = useState<boolean>(false)

  useEffect(() => {
    if (!erPatientPFData || !erPatientData) {
      router.back()
    }
  }, [erPatientPFData, erPatientData, router])

  const isPFAdd: boolean =
    erPatientData?.doctor_prof_fee === 0 && erPatientData?.payvenue === null

  const handleSubmit = async () => {
    setIsLoading(true)

    const numericAmount: number =
      stringCurrencyToNumeric(erPatientPFData?.amount ?? '0') ?? 0

    const isForcedPhilhealthOnly: boolean =
      erPatientPFData?.payVenue === PAY_VENUE.PERSONAL_PHILHEALTH &&
      numericAmount === 0

    const finalPayVenue: string = isForcedPhilhealthOnly
      ? PAY_VENUE.PHILHEALTH_ONLY.replace(/\d+/g, '')
      : (erPatientPFData?.payVenue ?? '')

    const selectedPayVenueLabel: string = isForcedPhilhealthOnly
      ? (PAY_VENUE_OPTIONS.find(
          option => option.value === PAY_VENUE.PHILHEALTH_ONLY,
        )?.label ?? '')
      : (PAY_VENUE_OPTIONS.find(
          option => option.value === erPatientPFData?.payVenue,
        )?.label ?? '')

    const payload: SaveProfessionalFeeRequestType = {
      admission_no: admissionNo,
      doctor_status_code: erPatientData?.doctor_status_code ?? '',
      doctor_prof_fee: isForcedPhilhealthOnly ? 0 : numericAmount,
      is_vat: erPatientPFData?.isVat ? YES : NO,
      selected_payvenue: selectedPayVenueLabel,
      payvenue: finalPayVenue,
      site: erPatientData?.site ?? '',
      room_no: erPatientData?.room_no ?? '',
      old_prof_fee: erPatientData?.doctor_prof_fee ?? 0,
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
    router.replace(`${DOCTOR_PORTAL_URL.ERPATIENT_DETAILS}/${admissionNo}`)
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
              lastName={erPatientData?.last_name ?? ''}
              middleName={erPatientData?.middle_name ?? ''}
              firstName={erPatientData?.first_name ?? ''}
              site={erPatientData?.site ?? ''}
              admissionDate={erPatientData?.admission_date ?? ''}
              roomNo={erPatientData?.room_no ?? ''}
              isCardCollapsed={false}
              layout="erpatient"
            />

            <ProfessionalFeeAmountSummaryCard
              amount={erPatientPFData?.amount ?? '0'}
              isVat={erPatientPFData?.isVat ?? false}
              payVenue={erPatientPFData?.payVenue ?? ''}
            />

            <ProfessionalFeePayVenueNotesCard
              payVenue={erPatientPFData?.payVenue ?? ''}
              amount={
                stringCurrencyToNumeric(erPatientPFData?.amount ?? '0') ?? 0
              }
              addVAT={erPatientPFData?.isVat ?? false}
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

export default ERPatientPFReviewPage
