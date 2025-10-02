/*
 * Created Date: January 18th 2025, 8:29:38 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 31st 2025, 5:55:10 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { FC, memo, ReactNode, useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import SubmitButton from '@/components/ui/button/SubmitButton'
import Clock4Icon from '@/public/icons/diagnostics/clock4.svg'
import DepartmentIcon from '@/public/icons/diagnostics/department.svg'
import PesoIcon from '@/public/icons/diagnostics/peso.svg'
import PreparationIcon from '@/public/icons/diagnostics/preparation.svg'
import SiteIcon from '@/public/icons/diagnostics/site.svg'
import StetoscopeIcon from '@/public/icons/diagnostics/stetoscope_icon.svg'
import { DIAGNOSTIC_SERVICE_FLAG } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

const DiagnosticServiceDetails: FC<
  GetDepartmentServiceDetailsResponseType & {
    onClick?: () => void
    disabled?: boolean
  }
> = ({
  description,
  preparation,
  estimatedTAT,
  siteDescription,
  price,
  department,
  isPackage,
  packageDetails,
  masterType,
  onClick,
  disabled = false,
}): ReactNode => {
  const [showMore, setShowMore] = useState<boolean>(false)

  const renderRow = (icon: string, label: string, value: string | string[]) => {
    const isList = Array.isArray(value)
    const display = isList ? (showMore ? value : value.slice(0, 5)) : [value]

    return (
      <div className="flex flex-row gap-[9px] items-start">
        <Image src={icon} alt={`${label} Icon`} width={24} height={24} />
        <div className="flex flex-col gap-[5px]">
          <h4 className="body-bold">{label}</h4>
          {isList ? (
            <>
              <p className="body-regular pl-4">
                <ul className="list-disc">
                  {display.map(val => (
                    <li key={`service-detail-row-${val}`}>{val}</li>
                  ))}
                </ul>
              </p>
              {!showMore && (
                <div
                  onClick={() => {
                    setShowMore(true)
                  }}
                  className="text-primaryIcon flex flex-row items-center cursor-pointer">
                  <ChevronDown size={20} />
                  <span>View More</span>
                </div>
              )}
            </>
          ) : (
            <p className="body-regular">{display[0]}</p>
          )}
        </div>
      </div>
    )
  }

  const isLaboratoryPacages = isPackage === DIAGNOSTIC_SERVICE_FLAG.PACKAGE_Y
  const packagesTitles = isPackage
    ? packageDetails?.map(
        (item: { description: string }) => item.description,
      ) || []
    : []

  return (
    <div className="flex flex-col gap-6">
      <h3 className="content-title">{description}</h3>
      <div className="flex flex-col gap-4">
        {renderRow(PreparationIcon, 'Preparation', preparation || '')}
        {renderRow(
          Clock4Icon,
          'Estimated Result Turnaround Time',
          estimatedTAT ?? '',
        )}
        {isLaboratoryPacages &&
          renderRow(StetoscopeIcon, 'Laboratory Studies', packagesTitles)}
        {renderRow(DepartmentIcon, 'Department', department ?? '')}
        {renderRow(SiteIcon, 'Site', siteDescription ?? '')}
        {Boolean(price) &&
          masterType !== 'OR' &&
          renderRow(PesoIcon, 'Price', formatAmount(price || 0))}
      </div>
      <SubmitButton disabled={disabled} className="h-12 mt-4" onClick={onClick}>
        Book this service
      </SubmitButton>
    </div>
  )
}

export default memo(DiagnosticServiceDetails)
