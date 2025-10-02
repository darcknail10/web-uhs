/*
 * Created Date: July 2nd 2025, 8:40:18 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { isEmpty, isEqual } from 'lodash'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import SelectionListCard from '@/components/ui/card/SelectionListCard'
import {
  DOCTOR_PORTAL_URL,
  PAY_VENUE,
  PAY_VENUE_OPTIONS,
  PF_QUESTION_OPTIONS,
} from '@/fixtures/doki'
import useInPatientStore from '@/state/useInPatientStore'
import { NO } from '@/utils/fixtures'
import { yesNoToBool } from '@/utils/stringHelper'

const InpatientPFPayVenuePage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { inPatientData, setInPatientPfData } = useInPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [pfAnswers, setPfAnswers] = useState<string[]>([NO])
  const [selectedPayVenue, setSelectedPayVenue] = useState<string | undefined>(
    undefined,
  )

  const initialPfAnswersRef = useRef<string[]>([NO])
  const initialSelectedPayVenueRef = useRef<string>(undefined)

  useEffect(() => {
    if (!pfAnswers.includes(NO)) {
      setSelectedPayVenue(undefined)
    }
  }, [pfAnswers])

  const isModified: boolean =
    !isEqual(pfAnswers, initialPfAnswersRef.current) ||
    selectedPayVenue !== initialSelectedPayVenueRef.current

  const normalizedInPatientData: InPatientDataType | null = inPatientData
    ? {
        ...inPatientData,
        philhealth_membership: inPatientData.philhealth_membership ?? null,
        insurance_company: inPatientData.insurance_company ?? null,
        insurance_hmo: inPatientData.insurance_hmo ?? null,
      }
    : null

  if (!normalizedInPatientData) {
    return (
      <ContentContainer title="Professional Fee" hasTitleButton={false}>
        <div>No patient data available.</div>
      </ContentContainer>
    )
  }

  const handlePayVenueChange = (payVenue: string | string[]) => {
    if (typeof payVenue === 'string') {
      setSelectedPayVenue(payVenue)
    } else {
      setPfAnswers(payVenue)
    }
  }

  const onClickNext = () => {
    const isSenior: boolean = yesNoToBool(inPatientData?.is_senior ?? NO)
    const isPWD: boolean = yesNoToBool(inPatientData?.is_pwd ?? NO)

    const allInsuranceCoordinator: boolean =
      pfAnswers.length > 0 &&
      pfAnswers.every(answer => answer === PAY_VENUE.INSURANCE_COORDINATOR)

    const isPfAnswersEmpty: boolean = isEmpty(pfAnswers)
    const isPayVenueEmpty: boolean = isEmpty(selectedPayVenue)

    const { payVenue, nextPath } = (() => {
      if (allInsuranceCoordinator && isPayVenueEmpty) {
        return {
          payVenue: PAY_VENUE.INSURANCE_COORDINATOR,
          nextPath: DOCTOR_PORTAL_URL.PROFESSIONAL_FEE_REVIEW(admissionNo),
        }
      }

      if (isPfAnswersEmpty && isPayVenueEmpty) {
        return {
          payVenue: PAY_VENUE.PATIENT_NOT_SEEN,
          nextPath: DOCTOR_PORTAL_URL.PROFESSIONAL_FEE_REVIEW(admissionNo),
        }
      }

      return {
        payVenue: selectedPayVenue,
        nextPath: DOCTOR_PORTAL_URL.PROFESSIONAL_FEE_UPDATE(admissionNo),
      }
    })()

    setInPatientPfData({ isSenior, isPWD, payVenue })
    router.push({ pathname: nextPath })
  }

  return (
    <ContentContainer
      title="Professional Fee"
      hasTitleButton={false}
      contentClassName="!bg-transparent !px-0">
      <div className="flex gap-5">
        <div className="flex flex-col gap-5 w-2/5">
          <InPatientDetailsCard {...normalizedInPatientData} />
        </div>
        <div className="w-3/5 space-y-5">
          <SelectionListCard
            options={PF_QUESTION_OPTIONS}
            selectionType="multiple"
            value={pfAnswers}
            onChange={selectedValue => handlePayVenueChange(selectedValue)}
          />
          <SelectionListCard
            title="Select Pay Venue"
            options={PAY_VENUE_OPTIONS}
            selectionType="single"
            value={selectedPayVenue}
            disabled={!pfAnswers.includes(NO)}
            onChange={selectedValue => handlePayVenueChange(selectedValue)}
          />
          <Card className="w-full">
            <CardContent className="p-4">
              <Button
                className="h6-bold capitalize w-full"
                disabled={
                  !isModified ||
                  (pfAnswers.includes(NO) && isEmpty(selectedPayVenue))
                }
                onClick={onClickNext}>
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentContainer>
  )
}

export default InpatientPFPayVenuePage
