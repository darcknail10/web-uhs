/*
 * Created Date: January 20th 2025, 11:06:44 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: April 29th 2025, 3:19:57 pm
 * Modified By: <Neil Aaron James Reyes> (nreyes@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import MedicalRecordsCard from '@/components/ui/card/MedicalRecordsCard'
import NoMedicalRecords from '@/components/ui/noRecordsFound'
import EmergencyIcon from '@/public/images/medical-records/emergency_unit.svg'
import ExcecutiveIcon from '@/public/images/medical-records/executive_units.svg'
import InPatientIcon from '@/public/images/medical-records/in-patient.svg'
import OutPatientIcon from '@/public/images/medical-records/Outpatient.svg'
import { getAllMedRecords } from '@/services/recordsService'
import useRecordStore from '@/state/useRecordsStore'
import {
  PAGE_URL,
  PATIENT_STATUS,
  PATIENT_STATUS_VALUE,
} from '@/utils/fixtures'

const MEDICAL_RECORDS_ICONS = {
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.INPATIENT].toLowerCase()]: InPatientIcon,
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.OUTPATIENT].toLowerCase()]:
    OutPatientIcon,
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.EMERGENCY_ROOM].toLowerCase()]:
    EmergencyIcon,
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.EXECUTIVE_HEALTH_UNIT].toLowerCase()]:
    ExcecutiveIcon,
}

const MedicalRecords = () => {
  const router: NextRouter = useRouter()
  const { setRecordsForView } = useRecordStore()
  const [isLoading, setIsloading] = useState(false)
  const [medicalRecords, setMedicalRecords] = useState<
    AllMedRecordsDataTypes[]
  >([])

  useEffect(() => {
    const fetchApi = async () => {
      setIsloading(true)
      const allMedicalRecords = await getAllMedRecords()

      setMedicalRecords(allMedicalRecords)
      setIsloading(false)
    }

    fetchApi()
  }, [])

  const onNavigateTo = (itemForVIew: AllMedRecordsDataTypes) => (): void => {
    setRecordsForView(itemForVIew)
    router.push(PAGE_URL.MEDICAL_RECORDS_DOWNLOADS)
  }

  if (isLoading) {
    return (
      <div className="self-center mt-4 w-full h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  if (!medicalRecords.length) {
    return (
      <ContentContainer
        title="Medical Records"
        hasTitleButton={false}
        className="content-container"
        contentClassName="p-4 gap-4">
        <NoMedicalRecords
          useHomeBtn
          title="No Medical Records Available"
          description="Check this section for your medical records, including completed and ongoing updates."
        />
      </ContentContainer>
    )
  }

  return (
    <main className="pb-10 grid gap-4">
      <ContentContainer
        title="Medical Records"
        hasTitleButton={false}
        className="content-container"
        contentClassName="p-4 gap-4">
        {medicalRecords.map(recordItem => (
          <MedicalRecordsCard
            key={`${recordItem.accountNo}`}
            onClick={onNavigateTo(recordItem)}
            accountNo={recordItem.accountNo}
            dateOfDischarge={recordItem?.dischargedDate || 'N/A'}
            site={recordItem.site}
            rightIcon={
              MEDICAL_RECORDS_ICONS[recordItem.type.toLocaleLowerCase()]
            }
          />
        ))}
      </ContentContainer>
    </main>
  )
}

export default MedicalRecords
