/*
 * Created Date: July 8th 2025, 7:08:16 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode } from 'react'
import Image, { StaticImageData } from 'next/image'
import { PAY_VENUE } from '@/fixtures/doki'
import CharityAvatar from '@/public/images/pay-venue/charity.svg'
import InsurancePhilhealthAvatar from '@/public/images/pay-venue/insurance_philhealth.svg'
import PersonalPhilhealthAvatar from '@/public/images/pay-venue/personal_philhealth.svg'
import PhilhealthOnlyAvatar from '@/public/images/pay-venue/philhealth.svg'

import { Button } from '../button'
import { Card, CardContent } from '../card'

interface ICaseRateCard {
  payVenue: string
  onViewCaseRate?: () => void
}

const ProfessionalFeeCaseRateCard: React.FC<ICaseRateCard> = ({
  payVenue,
  onViewCaseRate,
}): ReactNode => {
  const PAY_VENUE_MAPPING: Record<string, StaticImageData> = {
    [PAY_VENUE.INSURANCE_PHILHEALTH]: InsurancePhilhealthAvatar,
    [PAY_VENUE.PERSONAL_PHILHEALTH]: PersonalPhilhealthAvatar,
    [PAY_VENUE.PHILHEALTH_ONLY]: PhilhealthOnlyAvatar,
    [PAY_VENUE.CHARITY]: CharityAvatar,
  }
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col justify-center items-center gap-4">
          <Image
            src={PAY_VENUE_MAPPING[payVenue]}
            width={200}
            height={200}
            alt="Pay Venue Banner"
            priority
          />
          {payVenue !== PAY_VENUE.CHARITY && (
            <Button
              variant="outline"
              size="sm"
              className="w-2/4 rounded-xl body-regular font-bold capitalize"
              onClick={onViewCaseRate}>
              View Case Rates
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfessionalFeeCaseRateCard
