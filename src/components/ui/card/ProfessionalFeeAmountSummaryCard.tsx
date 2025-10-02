/*
 * Created Date: July 9th 2025, 11:26:05 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'
import { PAY_VENUE, PAY_VENUE_OPTIONS } from '@/fixtures/doki'
import { formatAmount, stringCurrencyToNumeric } from '@/utils/stringHelper'

import { Card, CardContent } from '../card'

const INSURANCE_COORDINATOR_FEE_LABEL = `Insurance Coordinator's Fee`
const PATIENT_NOT_SEEN_LABEL = 'Patient NOT SEEN'

interface IProfessionalFeeAmountSummaryCard {
  amount: string
  isVat: boolean
  payVenue: string
}

const ProfessionalFeeAmountSummaryCard: React.FC<
  IProfessionalFeeAmountSummaryCard
> = ({ amount, isVat, payVenue }: IProfessionalFeeAmountSummaryCard) => {
  const payVenueTag: string = (() => {
    if (payVenue === PAY_VENUE.INSURANCE_COORDINATOR) {
      return INSURANCE_COORDINATOR_FEE_LABEL
    }

    if (payVenue === PAY_VENUE.PATIENT_NOT_SEEN) {
      return PATIENT_NOT_SEEN_LABEL
    }

    return (
      PAY_VENUE_OPTIONS.find(option => option.value === payVenue)?.label ?? ''
    )
  })()

  const vatLabel: string =
    payVenue === PAY_VENUE.PHILHEALTH_ONLY || payVenue === PAY_VENUE.CHARITY
      ? 'No VAT'
      : isVat
        ? '+ VAT'
        : 'No VAT'

  return (
    <Card>
      <CardContent className="p-4 space-y-1">
        <div className="flex justify-between items-center">
          <p className="text-lg">Amount</p>
          <p className="h6 font-bold">
            {formatAmount(stringCurrencyToNumeric(amount) ?? '0')}{' '}
            <span className="text-sm text-gray-500 font-normal">
              &#40;{vatLabel}&#41;
            </span>
          </p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm">Pay Venue</p>
          <p className="text-xs bg-primary text-white rounded-full px-2 py-1">
            {payVenueTag}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfessionalFeeAmountSummaryCard
