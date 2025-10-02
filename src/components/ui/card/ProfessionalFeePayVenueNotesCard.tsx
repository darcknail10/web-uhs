/*
 * Created Date: July 10th 2025, 8:30:07 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { useEffect, useState } from 'react'
import clsx from 'clsx'
import { PAY_VENUE, PAY_VENUE_SCREEN_CONTEXT } from '@/fixtures/doki'
import { getPFSpielsForPayVenue } from '@/utils/stringHelper'

import { Card, CardContent } from '../card'

interface IProfessionalFeePayVenueNotesCard extends ProfessionalFeeSpielParams {
  payVenue: string
}

const ProfessionalFeePayVenueNotesCard: React.FC<
  IProfessionalFeePayVenueNotesCard
> = ({
  isSenior,
  payVenue,
  amount,
  addVAT,
  screen,
}: IProfessionalFeePayVenueNotesCard) => {
  const [payVenueSpiels, setPayVenueSpiels] = useState<string[]>()

  useEffect(() => {
    const spielParams: ProfessionalFeeSpielParams = {
      isSenior,
      amount,
      addVAT,
      screen,
    }
    setPayVenueSpiels(getPFSpielsForPayVenue(payVenue, spielParams))
  }, [amount, addVAT])
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <ul
          className={clsx('bodysub-regular', {
            'list-disc list-inside':
              payVenue !== PAY_VENUE.CHARITY ||
              [
                PAY_VENUE_SCREEN_CONTEXT.VIEW,
                PAY_VENUE_SCREEN_CONTEXT.REVIEW,
              ].includes(screen || ''),
          })}>
          {payVenueSpiels &&
            payVenueSpiels.map((line: string, index: number) => {
              const parts = line.split(/(₱[0-9,\.]+)/g)
              return (
                <li
                  key={index}
                  className={clsx('text-sm', {
                    '!text-error-500':
                      payVenue !== PAY_VENUE.CHARITY ||
                      [
                        PAY_VENUE_SCREEN_CONTEXT.VIEW,
                        PAY_VENUE_SCREEN_CONTEXT.REVIEW,
                      ].includes(screen || ''),
                  })}>
                  {parts.map((part, i) => (
                    <span
                      key={i}
                      className={clsx({
                        'font-bold': /^₱[0-9,\.]+$/.test(part),
                      })}>
                      {part}
                    </span>
                  ))}
                </li>
              )
            })}
        </ul>
      </CardContent>
    </Card>
  )
}

export default ProfessionalFeePayVenueNotesCard
