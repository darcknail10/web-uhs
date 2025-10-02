/*
 * Created Date: January 26th 2025, 10:03:56 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 19th 2025, 9:26:13 am
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import MedicalRecordsCard from '@/components/ui/card/MedicalRecordsCard'
import NoMedicalRecords from '@/components/ui/noRecordsFound'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import EmergencyIcon from '@/public/images/medical-records/emergency_unit.svg'
import ExcecutiveIcon from '@/public/images/medical-records/executive_units.svg'
import InPatientIcon from '@/public/images/medical-records/in-patient.svg'
import OutPatientIcon from '@/public/images/medical-records/Outpatient.svg'
import { getAllSoa } from '@/services/soaService'
import useAccountPayment from '@/state/useAccountPayment'
import useAuthStore from '@/state/useAuthStore'
import useRecordStore from '@/state/useRecordsStore'
import {
  INITIATED_FROM,
  PAGE_URL,
  PATIENT_STATUS,
  PATIENT_STATUS_LIST,
  PATIENT_STATUS_VALUE,
} from '@/utils/fixtures'

const ESOA_ICONS = {
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.INPATIENT].toLocaleLowerCase()]:
    InPatientIcon,
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.OUTPATIENT].toLocaleLowerCase()]:
    OutPatientIcon,
  [PATIENT_STATUS_VALUE[PATIENT_STATUS.EMERGENCY_ROOM].toLocaleLowerCase()]:
    EmergencyIcon,
  [PATIENT_STATUS_VALUE[
    PATIENT_STATUS.EXECUTIVE_HEALTH_UNIT
  ].toLocaleLowerCase()]: ExcecutiveIcon,
}

const MedicalRecords = () => {
  const { setDownloadSoaForView } = useRecordStore()
  const setInitiatedFrom = useAccountPayment(state => state.setInitiatedFrom)
  const user = useAuthStore(state => state.user)
  const [isLoading, setIsloading] = useState<boolean>(false)
  const router: NextRouter = useRouter()
  const [selectedTab, setSelectedTab] = useState<string>(PATIENT_STATUS.ALL)
  const [allSoa, setAllSoa] = useState<SoaDataType[]>()
  let eSoaList: SoaDataType[] = []

  useEffect(() => {
    if (!user?.patientId) return
    const fetchApi = async () => {
      try {
        setIsloading(true)
        const response = await getAllSoa({ patientId: user?.patientId || '' })
        setAllSoa(response)
      } catch (error) {
        console.error('Failed to download SOA:', error)
      } finally {
        setIsloading(false)
      }
    }

    fetchApi()
  }, [user?.patientId])

  const onNavigateTo = (soaData: SoaDataType) => (): void => {
    setDownloadSoaForView(soaData)
    setInitiatedFrom(INITIATED_FROM.ESOA)
    router.push(PAGE_URL.E_SOA_DOWNLOADS)
  }

  if (allSoa && selectedTab) {
    eSoaList =
      allSoa?.filter(soaItem => {
        if (selectedTab === PATIENT_STATUS.ALL) {
          return true
        }

        return soaItem.account_Type == PATIENT_STATUS_VALUE[selectedTab]
      }) || []
  }

  if (isLoading) {
    return (
      <div className="self-center mt-4 w-full h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  return (
    <ContentContainer
      title="eSOA"
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3">
      <p className="-ml-2 text-[16px] text-grey-500">
        Pick the healthcare service you’re looking for
      </p>
      <FilterSelection
        selectionOptions={PATIENT_STATUS_LIST}
        activeSelection={selectedTab}
        onSelect={setSelectedTab}
      />
      {eSoaList?.length ? (
        eSoaList.map((recordItem, index) => (
          <MedicalRecordsCard
            key={`${recordItem.account_No}-${recordItem.account_Type}-${index}`}
            onClick={onNavigateTo(recordItem)}
            accountNo={recordItem.account_No}
            dateOfDischarge={recordItem.discharged_Date}
            site={recordItem.site_Desc}
            rightIcon={ESOA_ICONS[recordItem.account_Type.toLocaleLowerCase()]}
          />
        ))
      ) : (
        <NoMedicalRecords
          useHomeBtn
          title="No Statements Available"
          description="Check this section for your electronic statements of account."
        />
      )}
    </ContentContainer>
  )
}

export default MedicalRecords
