/*
 * Created Date: July 7th 2025, 5:42:33 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import ProfessionalFeeCaseRateCard from '@/components/ui/card/ProfessionalFeeCaseRateCard'
import ProfessionalFeePayVenueNotesCard from '@/components/ui/card/ProfessionalFeePayVenueNotesCard'
import { Checkbox } from '@/components/ui/checkbox'
import FormCurrencyInput from '@/components/ui/input/FormCurrencyInput'
import { Label } from '@/components/ui/label'
import CaseRatesModal from '@/components/ui/modal/CaseRatesModal'
import {
  DOCTOR_PORTAL_URL,
  PAY_VENUE,
  PAY_VENUE_SCREEN_CONTEXT,
} from '@/fixtures/doki'
import useInPatientStore from '@/state/useInPatientStore'
import { stringCurrencyToNumeric } from '@/utils/stringHelper'

const InpatientPFUpdatePage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { inPatientData, inPatientPFData, setInPatientPfData } =
    useInPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [professionalFee, setProfessionalFee] = useState<string>('₱ 0')
  const [pfSpielParams, setPfSpielParams] =
    useState<ProfessionalFeeSpielParams>()
  const [isAddVat, setIsAddVat] = useState<boolean>(false)
  const [isOpenCaseRates, setIsOpenCaseRates] = useState<boolean>(false)
  useEffect(() => {
    if (!inPatientPFData || !inPatientData) {
      router.back()
    }

    setIsAddVat(!(inPatientPFData?.isSenior || inPatientPFData?.isPWD))
  }, [inPatientPFData, inPatientData, router])

  useEffect(() => {
    setPfSpielParams({
      amount: stringCurrencyToNumeric(professionalFee) ?? 0,
      isSenior: inPatientPFData?.isSenior ?? false,
      addVAT: isAddVat,
    })
  }, [professionalFee, isAddVat])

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

  const handleViewCaseRate = () => {
    setIsOpenCaseRates(true)
  }

  const onClickNext = () => {
    setInPatientPfData({
      ...inPatientPFData,
      amount: professionalFee,
      isVat: isAddVat,
    })
    router.push({
      pathname: DOCTOR_PORTAL_URL.PROFESSIONAL_FEE_REVIEW(admissionNo),
    })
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
          <ProfessionalFeeCaseRateCard
            payVenue={inPatientPFData?.payVenue as string}
            onViewCaseRate={handleViewCaseRate}
          />

          {inPatientPFData &&
            [
              PAY_VENUE.INSURANCE_PHILHEALTH,
              PAY_VENUE.PERSONAL_PHILHEALTH,
            ].includes(inPatientPFData?.payVenue ?? '') && (
              <Card className="w-full">
                <CardContent className="p-4">
                  <Label className="text-sm font-bold">Professional Fee</Label>
                  <FormCurrencyInput
                    id="professionalFee"
                    value={professionalFee}
                    onChange={setProfessionalFee}
                    label=""
                    maxLength={14}
                    inputMode="decimal"
                    placeholder="Enter Amount"
                    isFloatingLabel={false}
                    className="mt-2"
                  />

                  {(inPatientPFData.isPWD || inPatientPFData.isSenior) &&
                  professionalFee ? (
                    <div className="flex items-center justify-between rounded-xl border p-4 gap-3 mt-2 border-gray-300">
                      <p>
                        {inPatientPFData.isPWD
                          ? 'VAT Not Applicable. Patient is PWD.'
                          : 'VAT Not Applicable. Patient is Senior.'}
                      </p>
                    </div>
                  ) : (
                    <Label
                      htmlFor="addVAT"
                      className={`flex items-center justify-between rounded-xl border p-4 gap-3 mt-2 cursor-pointer transition ${
                        isAddVat ? `border-primary` : 'border-gray-300'
                      }`}>
                      <p>Add VAT?</p>
                      <Checkbox
                        id="addVAT"
                        checked={isAddVat}
                        onCheckedChange={checked => {
                          setIsAddVat(checked === true)
                        }}
                      />
                    </Label>
                  )}
                </CardContent>
              </Card>
            )}

          <ProfessionalFeePayVenueNotesCard
            payVenue={inPatientPFData?.payVenue ?? ''}
            amount={pfSpielParams?.amount ?? 0}
            isSenior={pfSpielParams?.isSenior ?? false}
            addVAT={pfSpielParams?.addVAT ?? false}
            screen={
              PAY_VENUE_SCREEN_CONTEXT.UPDATE as ProfessioFeeScreenContext
            }
          />

          <Card className="w-full">
            <CardContent className="p-4">
              <Button
                className="h6-bold capitalize w-full"
                onClick={onClickNext}>
                Next
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <CaseRatesModal
        open={isOpenCaseRates}
        onOpenChange={setIsOpenCaseRates}
        className="max-w-[600px]"
      />
    </ContentContainer>
  )
}

export default InpatientPFUpdatePage
