/*
 * Created Date: July 9th 2025, 11:37:24 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 10:41:28 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import ButtonCard from '@/components/ui/card/ButtonCard'
import CollapsibleCard from '@/components/ui/card/CollapsibleCard'
import ERPatientDetailsCard from '@/components/ui/card/ERPatientDetailsCard'
import PatientDoctorsListCard from '@/components/ui/card/PatientDoctorsListCard'
import ProfessionalFeeButtonCard from '@/components/ui/card/ProfessionalFeeButtonCard'
import SkeletonDokiPatientInfoLayout from '@/components/ui/loader/SkeletonDokiPatientInfoLayout'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import { getERPatientInformation } from '@/services/erPatientService'
import useERPatientStore from '@/state/useERPatientStore'

const ERPatientDetailsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { setERPatientData } = useERPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [patientInfo, setPatientInfo] = useState<ERPatientType | null>()
  const [chiefComplaint, setChiefComplaint] = useState<string>('')
  const [doctorList, setDoctorList] = useState<DoctorListItemType[]>([])

  useEffect(() => {
    if (!router.isReady || !admissionNo) {
      return
    }

    const fetchData = async () => {
      const { data } = await getERPatientInformation(admissionNo)

      setPatientInfo(data?.erpatiet_details)
      setChiefComplaint(data?.erpatiet_details.chief_complaint || '-')
      setDoctorList(
        data?.patients_co_doctors_model_list.map(
          ({
            dr_code,
            first_name,
            last_name,
            status,
          }: ERPatientCoDoctorType) => ({
            dr_code,
            first_name,
            last_name,
            status,
          }),
        ) || [],
      )

      setIsLoading(false)
    }

    fetchData()
  }, [router.isReady, admissionNo])

  const handleProfessionalFeeButtonClick = () => {
    if (patientInfo) {
      setERPatientData(patientInfo)

      if (patientInfo.payvenue == null) {
        router.push(DOCTOR_PORTAL_URL.ERPATIENT_PROFESSIONAL_FEE(admissionNo))
      } else {
        router.push(
          DOCTOR_PORTAL_URL.ERPATIENT_PROFESSIONAL_FEE_VIEW(admissionNo),
        )
      }
    }
  }

  const handleViewResultsClick = () => {
    router.push(
      `${DOCTOR_PORTAL_URL.ERPATIENT_DIAGNOSTIC_RESULTS}/${patientInfo?.patient_no}?admission_no=${patientInfo?.admission_no}`,
    )
  }

  if (isLoading || !patientInfo) {
    return (
      <ContentContainer
        title="Patient Information"
        hasTitleButton={false}
        contentClassName="!bg-transparent !px-0">
        <SkeletonDokiPatientInfoLayout />
      </ContentContainer>
    )
  }

  return (
    <ContentContainer
      title="Patient Information"
      hasTitleButton={false}
      contentClassName="!bg-transparent !px-0">
      <div className="flex gap-5">
        <div className="patient-column-container">
          <ERPatientDetailsCard {...patientInfo} />
          <ProfessionalFeeButtonCard
            showIcon={patientInfo.payvenue != null}
            onClick={handleProfessionalFeeButtonClick}
          />
          <ButtonCard
            header="Diagnostic Results"
            title="View Results"
            onClick={handleViewResultsClick}
          />
          <CollapsibleCard
            header="Chief Complaint"
            description={chiefComplaint}
          />
        </div>
        <div className="w-2/5">
          <PatientDoctorsListCard doctorList={doctorList} />
        </div>
      </div>
    </ContentContainer>
  )
}

export default ERPatientDetailsPage
