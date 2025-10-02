/*
 * Created Date: July 11th 2025, 4:59:53 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useEffect } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ProfessionalFeeAmountSummaryCard from '@/components/ui/card/ProfessionalFeeAmountSummaryCard'
import ProfessionalFeePatientSummaryCard from '@/components/ui/card/ProfessionalFeePatientSummaryCard'
import ProfessionalFeePayVenueNotesCard from '@/components/ui/card/ProfessionalFeePayVenueNotesCard'
import {
  DOCTOR_PORTAL_URL,
  PAY_VENUE_OPTIONS,
  PAY_VENUE_SCREEN_CONTEXT,
} from '@/fixtures/doki'
import ProfessionalFeeSummaryAvatar from '@/public/images/pay-venue/pf_summary.svg'
import useInPatientStore from '@/state/useInPatientStore'
import { NO } from '@/utils/fixtures'
import { getInsurance } from '@/utils/inpatient'
import { getPayVenueFallback, yesNoToBool } from '@/utils/stringHelper'

const InpatientPFViewPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { inPatientData } = useInPatientStore()

  const admissionNo: string = router.query.admissionNo as string
  const payVenueFallback: string = getPayVenueFallback(inPatientData)

  useEffect(() => {
    if (!inPatientData) {
      router.back()
    }
    handlePayVenueFallback()
  }, [inPatientData, router])

  const handlePayVenueFallback = (): string => {
    const value =
      inPatientData?.payvenue === 'W'
        ? PAY_VENUE_OPTIONS.find(
            item => item.label === inPatientData.selected_payvenue,
          )?.value
        : inPatientData?.payvenue

    return value ?? ''
  }

  const handleModify = () => {
    router.push(DOCTOR_PORTAL_URL.PROFESSIONAL_FEE(admissionNo))
  }

  return (
    <ContentContainer
      title="Professional Fee"
      hasTitleButton={false}
      contentClassName="!bg-transparent !px-0">
      <div className="flex gap-5">
        <div className="flex flex-col gap-5 w-2/5 items-center">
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
            forDischargeDateTime={inPatientData?.for_discharge_date_time ?? ''}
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
            amount={inPatientData?.doctor_prof_fee.toString() ?? '0'}
            isVat={yesNoToBool(inPatientData?.is_vat ?? NO) ?? false}
            payVenue={payVenueFallback}
          />

          <ProfessionalFeePayVenueNotesCard
            payVenue={payVenueFallback}
            amount={inPatientData?.doctor_prof_fee ?? 0}
            isSenior={yesNoToBool(inPatientData?.is_senior ?? NO) ?? false}
            addVAT={yesNoToBool(inPatientData?.is_vat ?? NO) ?? false}
            screen={PAY_VENUE_SCREEN_CONTEXT.VIEW as ProfessioFeeScreenContext}
          />

          <Card className="w-full">
            <CardContent className="p-4">
              <Button
                className="h6-bold capitalize w-full"
                disabled={['1', 1].includes(String(inPatientData?.is_posted))}
                onClick={handleModify}>
                Modify
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentContainer>
  )
}

export default InpatientPFViewPage
