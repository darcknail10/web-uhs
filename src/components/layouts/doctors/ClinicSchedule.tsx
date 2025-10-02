/*
 * Created Date: January 17th 2025, 7:32:14 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 21st 2025, 2:26:39 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import Divider from '@/components/ui/custom/Divider'

const ClinicSchedule: FC<IClinicScheduleProps> = ({
  clinics,
}: IClinicScheduleProps) => {
  const renderRowInfo = (
    label: string,
    value: string | string[],
    isDarkDivider?: boolean,
  ) => (
    <>
      <div className="flex flex-row">
        <p className="body-semibold w-[84px]">{label}</p>
        {Array.isArray(value) ? (
          <p className="body-regular flex flex-col">
            {value.map((val, index) => (
              <span key={index}>{val}</span>
            ))}
          </p>
        ) : (
          <p className="body-regular">{value}</p>
        )}
      </div>
      <Divider className={isDarkDivider ? 'border-[#575f75]' : undefined} />
    </>
  )

  const renderClinicInfo = (
    clinic: DoctorClinicListType,
    hasDivider: boolean,
  ) => (
    <div className="flex flex-col gap-3">
      {renderRowInfo(
        'Site',
        clinic.SiteDescription.replace(/<br\/?>/g, '').replace(/&nbsp;/g, ''),
      )}
      {renderRowInfo(
        'Building',
        clinic.building.replace(/<br\/?>/g, '').replace(/&nbsp;/g, ''),
      )}
      {renderRowInfo(
        'Room #',
        clinic.roomNo.replace(/<br\/?>/g, '').replace(/&nbsp;/g, ''),
      )}
      {renderRowInfo(
        'Schedule',
        clinic.schedule.replace(/<br\/?>/g, '').replace(/&nbsp;/g, ''),
      )}
      {renderRowInfo(
        'Contact #',
        clinic.contactNo
          .replace(/<br\/?>/g, '')
          .replace(/&nbsp;/g, '')
          ?.split('\n'),
      )}
      {renderRowInfo(
        'Secretary',
        clinic.secretary
          .replace(/<br\/?>/g, '')
          .replace(/&nbsp;/g, '')
          .toUpperCase(),
        hasDivider,
      )}
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <h6 className="h6-bold">Clinic Schedule</h6>
      {clinics?.length
        ? clinics.map((clinic, index) =>
            renderClinicInfo(clinic, index < clinics.length - 1),
          )
        : '-'}
    </div>
  )
}

export default ClinicSchedule
