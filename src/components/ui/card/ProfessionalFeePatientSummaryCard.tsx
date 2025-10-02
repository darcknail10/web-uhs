/*
 * Created Date: July 9th 2025, 10:20:00 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useState } from 'react'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import TagList from '@/components/layouts/inpatient/TagList'
import { DISCOUNT_PROFILE, PATIENT_TYPE } from '@/fixtures/doki'
import { hospitalBranch } from '@/utils/fixtures'

import CollapseButton from '../button/CollapseButton'
import { Card, CardContent } from '../card'

interface IProfessionalFeePatientSummaryCard {
  lastName: string
  middleName: string
  firstName: string
  forDischargeDateTime?: string
  managedFrom?: string
  managedTo?: string
  site: string
  admissionDate: string
  roomNo: string
  bedNo?: string
  isSenior?: boolean
  isPWD?: boolean
  insurance?: string
  isCardCollapsed: boolean
  layout: 'inpatient' | 'erpatient'
}

interface InfoRowProps {
  label: string
  value: string
  valueClass?: string
}

const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  valueClass = '',
}: InfoRowProps) => (
  <div className="flex justify-between items-center">
    <p className="body-regular">{label}</p>
    <p className={clsx('body-regular', valueClass)}>{value}</p>
  </div>
)

const ProfessionalFeePatientSummaryCard: React.FC<
  IProfessionalFeePatientSummaryCard
> = ({
  lastName,
  middleName,
  firstName,
  site,
  admissionDate,
  roomNo,
  bedNo,
  isSenior,
  isPWD,
  forDischargeDateTime,
  insurance,
  managedFrom,
  managedTo,
  isCardCollapsed,
  layout,
}): ReactNode => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isCardCollapsed)

  const tagList: string[] = [
    isSenior && DISCOUNT_PROFILE.SENIOR,
    isPWD && DISCOUNT_PROFILE.PWD,
  ].filter(Boolean) as string[]

  const nameAndSiteInfo: InfoRowProps[] = [
    {
      label: 'Name:',
      value: `${firstName} ${middleName} ${lastName}`,
      valueClass: 'uppercase',
    },
    {
      label: 'Hospital Site:',
      value: hospitalBranch[site],
      valueClass: 'capitalize',
    },
  ]

  const roomInsuranceAdmissionInfo: InfoRowProps[] = [
    {
      label: 'Room:',
      value: roomNo,
    },
    {
      label: 'Admission Date:',
      value: admissionDate,
    },
  ]

  if (insurance) {
    roomInsuranceAdmissionInfo.push({
      label: 'Insurance:',
      value: insurance,
    })
  }

  if (managedFrom) {
    roomInsuranceAdmissionInfo.push({
      label: 'Managed From:',
      value: managedFrom,
    })
  }

  if (forDischargeDateTime && managedTo) {
    roomInsuranceAdmissionInfo.push({
      label: 'Managed To:',
      value: managedTo,
    })
  }

  const renderInpatientLayout = (): ReactNode => (
    <div className="flex flex-col w-full gap-1 py-2">
      {nameAndSiteInfo.map(({ label, value, valueClass }) => (
        <InfoRow
          key={label}
          label={label}
          value={value}
          valueClass={valueClass}
        />
      ))}
      {roomInsuranceAdmissionInfo.map(({ label, value }) => (
        <InfoRow key={label} label={label} value={value} />
      ))}
      {!isEmpty(tagList) && (
        <div className="flex gap-2 py-1">
          <TagList tagList={tagList} />
        </div>
      )}
    </div>
  )

  const renderErPatientLayout = (): ReactNode => (
    <div className="flex flex-col w-full gap-1 py-2">
      {nameAndSiteInfo.map(({ label, value, valueClass }) => (
        <InfoRow
          key={label}
          label={label}
          value={value}
          valueClass={valueClass}
        />
      ))}
      {!isEmpty(tagList) && (
        <div className="flex gap-2 py-1">
          <TagList tagList={tagList} />
        </div>
      )}
      <InfoRow label="Bed No." value={bedNo || ''} />
      <InfoRow label="Admission Date:" value={admissionDate} />
    </div>
  )

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-center gap-1 border-b border-b-stroke py-2">
          <p className="text-lg">Patient Details</p>
          <CollapseButton
            isCollapsed={!isCollapsed}
            onClick={() => setIsCollapsed(prev => !prev)}
          />
        </div>

        {isCollapsed ? (
          <div className="flex flex-col w-full gap-1 py-2">
            <div className="flex justify-between items-center">
              <p className="body-regular">Name:</p>
              <p className="body-regular uppercase">{`${firstName} ${middleName} ${lastName}`}</p>
            </div>
            <p className="body-regular capitalize">
              {`${hospitalBranch[site]} | ${roomNo}`}{' '}
            </p>
          </div>
        ) : layout === PATIENT_TYPE.INPATIENT ? (
          renderInpatientLayout()
        ) : (
          renderErPatientLayout()
        )}
      </CardContent>
    </Card>
  )
}

export default ProfessionalFeePatientSummaryCard
