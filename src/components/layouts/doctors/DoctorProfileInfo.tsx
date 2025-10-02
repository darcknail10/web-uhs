/*
 * Created Date: January 17th 2025, 6:20:34 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 21st 2025, 2:28:14 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import ClinicSchedule from '@/components/layouts/doctors/ClinicSchedule'
import HmoTag from '@/components/ui/badge/HmoTag'
import HMOIcon from '@/public/icons/hmo.svg'
import { getDoctorHmos, getDoctorProfile } from '@/services/doctorService'
import { emptyDoctorInfo } from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

interface IDoctorProfileInfoProps {
  doctorCode: string
}

const DoctorProfileInfo = ({ doctorCode }: IDoctorProfileInfoProps) => {
  const [doctorInfo, setDoctorInfo] = useState<GetDoctorProfileResponseType>({
    ...emptyDoctorInfo,
  })
  const [hmoList, setHmoList] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async (doctorCode: string) => {
      const info: GetDoctorProfileResponseType =
        await getDoctorProfile(doctorCode)
      setDoctorInfo(info ? { ...info } : { ...emptyDoctorInfo })
    }

    const fetchHmoData = async (doctorCode: string) => {
      const hmos: string[] = await getDoctorHmos(doctorCode)
      setHmoList([...hmos])
    }

    if (doctorCode) {
      fetchData(doctorCode)
      fetchHmoData(doctorCode)
    }
  }, [doctorCode])

  const specializations: string[] = [doctorInfo.specialization]
  if (doctorInfo?.subSpecialization?.trim()) {
    specializations.push(doctorInfo.subSpecialization)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h3 className="content-title">{capitalize(doctorInfo.name)}</h3>
        <p className="disabled-text">
          {specializations?.length ? specializations?.join('  •  ') : '-'}
        </p>
      </div>
      <div className="flex flex-row gap-[9px] py-3 items-start">
        <Image src={HMOIcon} alt="HMO Icon" width={24} height={24} />
        <div className="flex flex-col gap-2">
          <h4 className="body-bold">HMO Accreditations</h4>
          {hmoList?.length ? (
            <div className="flex flex-row flex-wrap gap-2">
              {hmoList.map(hmo => (
                <HmoTag key={hmo} hmo={hmo} />
              ))}
            </div>
          ) : (
            '-'
          )}
        </div>
      </div>
      <ClinicSchedule clinics={doctorInfo.clinics} />
      {/* TODO: implement submit button later */}
      {/* <SubmitButton
        className="h-12 mt-4"
        onClick={() => router.push(PAGE_URL.BOOK_SERVICE)}>
        Book this service
      </SubmitButton> */}
    </div>
  )
}

export default DoctorProfileInfo
