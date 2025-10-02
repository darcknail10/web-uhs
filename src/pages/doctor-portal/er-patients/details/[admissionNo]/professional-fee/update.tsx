/*
 * Created Date: July 14th 2025, 10:32:30 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: August 30th 2025, 3:25:14 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */
import React, { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ERPatientDetailsCard from '@/components/ui/card/ERPatientDetailsCard'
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
import useERPatientStore from '@/state/useERPatientStore'
import { stringCurrencyToNumeric } from '@/utils/stringHelper'

const ERPatientPFUpdatePage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { erPatientData, erPatientPFData, setERPatientPfData } =
    useERPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [professionalFee, setProfessionalFee] = useState<string>('₱ 0')
  const [pfSpielParams, setPfSpielParams] =
    useState<ProfessionalFeeSpielParams>()
  const [isAddVat, setIsAddVat] = useState<boolean>(true)
  const [isOpenCaseRates, setIsOpenCaseRates] = useState<boolean>(false)

  useEffect(() => {
    if (!erPatientPFData || !erPatientData) {
      router.back()
    }
  }, [erPatientPFData, erPatientData, router])

  useEffect(() => {
    setPfSpielParams({
      amount: stringCurrencyToNumeric(professionalFee) ?? 0,
      addVAT: isAddVat,
    })
  }, [professionalFee, isAddVat])

  const normalizedERPatientData: ERPatientType | null = erPatientData
    ? {
        ...erPatientData,
        admission_no: erPatientData.admission_no ?? '',
      }
    : null

  if (!normalizedERPatientData) {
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
    setERPatientPfData({
      ...erPatientPFData,
      amount: professionalFee,
      isVat: isAddVat,
    })
    router.push({
      pathname:
        DOCTOR_PORTAL_URL.ERPATIENT_PROFESSIONAL_FEE_REVIEW(admissionNo),
    })
  }

  return (
    <ContentContainer
      title="Professional Fee"
      hasTitleButton={false}
      contentClassName="!bg-transparent !px-0">
      <div className="flex gap-5">
        <div className="flex flex-col gap-5 w-2/5">
          <ERPatientDetailsCard {...normalizedERPatientData} />
        </div>
        <div className="w-3/5 space-y-5">
          <ProfessionalFeeCaseRateCard
            payVenue={erPatientPFData?.payVenue as string}
            onViewCaseRate={handleViewCaseRate}
          />

          {erPatientPFData &&
            [
              PAY_VENUE.INSURANCE_PHILHEALTH,
              PAY_VENUE.PERSONAL_PHILHEALTH,
            ].includes(erPatientPFData?.payVenue ?? '') && (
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
                        setIsAddVat(!!checked)
                      }}
                    />
                  </Label>
                </CardContent>
              </Card>
            )}

          <ProfessionalFeePayVenueNotesCard
            payVenue={erPatientPFData?.payVenue ?? ''}
            amount={pfSpielParams?.amount ?? 0}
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

export default ERPatientPFUpdatePage
