/*
 * Created Date: July 14th 2025, 11:56:51 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: August 30th 2025, 3:22:32 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ProfessionalFeeAmountSummaryCard from '@/components/ui/card/ProfessionalFeeAmountSummaryCard'
import ProfessionalFeePatientSummaryCard from '@/components/ui/card/ProfessionalFeePatientSummaryCard'
import ProfessionalFeePayVenueNotesCard from '@/components/ui/card/ProfessionalFeePayVenueNotesCard'
import { DOCTOR_PORTAL_URL, PAY_VENUE_SCREEN_CONTEXT } from '@/fixtures/doki'
import ProfessionalFeeSummaryAvatar from '@/public/images/pay-venue/pf_summary.svg'
import useERPatientStore from '@/state/useERPatientStore'
import { getPayVenueFallback, yesNoToBool } from '@/utils/stringHelper'

const ERPatientPFViewPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { erPatientData } = useERPatientStore()

  const admissionNo: string = router.query.admissionNo as string
  const payVenueFallback: string = getPayVenueFallback(erPatientData)

  const handleModify = () => {
    router.push(DOCTOR_PORTAL_URL.ERPATIENT_PROFESSIONAL_FEE(admissionNo))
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
            lastName={erPatientData?.last_name ?? ''}
            middleName={erPatientData?.middle_name ?? ''}
            firstName={erPatientData?.first_name ?? ''}
            site={erPatientData?.site ?? ''}
            admissionDate={erPatientData?.admission_date ?? ''}
            roomNo={erPatientData?.room_no ?? ''}
            bedNo={erPatientData?.er_bed ?? ''}
            isCardCollapsed={false}
            layout="erpatient"
          />

          <ProfessionalFeeAmountSummaryCard
            amount={erPatientData?.doctor_prof_fee.toString() ?? '0'}
            isVat={yesNoToBool(erPatientData?.is_vat ?? '') ?? false}
            payVenue={payVenueFallback}
          />

          <ProfessionalFeePayVenueNotesCard
            payVenue={payVenueFallback}
            amount={erPatientData?.doctor_prof_fee ?? 0}
            addVAT={yesNoToBool(erPatientData?.is_vat ?? '') ?? false}
            screen={PAY_VENUE_SCREEN_CONTEXT.VIEW as ProfessioFeeScreenContext}
          />

          <Card className="w-full">
            <CardContent className="p-4">
              <Button
                className="h6-bold capitalize w-full"
                disabled={['1', 1].includes(String(erPatientData?.is_posted))}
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

export default ERPatientPFViewPage
