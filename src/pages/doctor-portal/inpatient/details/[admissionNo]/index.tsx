/*
 * Created Date: June 24th 2025, 3:12:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 27th 2025, 10:10:04 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import ButtonCard from '@/components/ui/card/ButtonCard'
import CollapsibleCard from '@/components/ui/card/CollapsibleCard'
import DischargeInstructionForApprovalCard from '@/components/ui/card/DischargeInstructionForApprovalCard'
import HistoricalDischargeInstructionCard from '@/components/ui/card/HistoricalDischargeInstructionCard'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import PatientDoctorsListCard from '@/components/ui/card/PatientDoctorsListCard'
import ProfessionalFeeButtonCard from '@/components/ui/card/ProfessionalFeeButtonCard'
import PendingProgressNotes from '@/components/ui/custom/PendingProgressNotes'
import SkeletonCardList from '@/components/ui/loader/SkeletonCardList'
import SkeletonDokiPatientInfoLayout from '@/components/ui/loader/SkeletonDokiPatientInfoLayout'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import {
  getInPatientCoDoctors,
  getInPatientDischargeInstructionRetrieveForApproval,
  getInPatientHistoricalDischargeInstructions,
  getInpatientPatientDetails,
  getInpatientPatientDiagnosisDetails,
  getProgressNotesForApprovalCount,
} from '@/services/inpatientService'
import useInPatientStore from '@/state/useInPatientStore'

const defaultInPatientHistoricalDischargeInstructionsValue = {
  account_no: '',
  name: '',
  age: 0,
  sex: '',
  birthdate: '',
  patient_no: '',
  room_no: '',
  attending_physician: '',
  diagnosis: '',
  date_admitted: '',
  date_discharged: '',
  care_required: '',
  ff_up_visit_dr1: null,
  ff_up_visit_dr2: null,
  ff_up_visit_date1: null,
  ff_up_visit_date2: null,
  lab_ff_up1: null,
  lab_ff_up2: null,
  lab_ff_up_date1: null,
  lab_ff_up_date2: null,
  proc_ff_up1: null,
  proc_ff_up2: null,
  proc_ff_up_date1: null,
  proc_ff_up_date2: null,
  prepared_by: '',
  instructions_given_by: null,
  received: null,
  station: '',
  user_created: '',
  date_created: '',
  user_updated: null,
  date_updated: null,
  printed: 0,
  user_printed: null,
  date_printed: null,
  ap_dr_code: null,
  resi_dr_code: null,
  care_diet: null,
  care_activity: null,
  care_others: null,
  ds_status: null,
}

const InpatientPatientDetailsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { setInPatientData } = useInPatientStore()

  const admissionNo: string = router.query.admissionNo as string

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isCoDoctorsLoading, setIsCoDoctorsLoading] = useState<boolean>(false)
  const [data, setData] = useState<InPatientDataType | null>()
  const [diagnosisData, setDiagnosisData] = useState<DiagnosisDataType | null>()
  const [coDoctors, setCoDoctors] = useState<InPatientDoctorDetailsType[]>([])
  const [forApprovalCount, setForApprovalCount] = useState<number>(0)
  const [historicalDischargeInstructions, setHistoricalDischargeInstructions] =
    useState<InPatientHistoricalDischargeInstructionsType[]>([])
  const [
    pendingHistoricalDischargeInstructions,
    setPendingHistoricalDischargeInstructions,
  ] = useState<InPatientHistoricalDischargeInstructionsType>(
    defaultInPatientHistoricalDischargeInstructionsValue,
  )

  const fetchCoDoctors = async () => {
    if (!admissionNo) return

    setIsCoDoctorsLoading(true)

    const coDoctorsResponse: GetInPatientCoDoctorsResponseType =
      await getInPatientCoDoctors(admissionNo)
    setCoDoctors([...coDoctorsResponse.data])

    setIsCoDoctorsLoading(false)
  }

  useEffect(() => {
    if (!router.isReady || !admissionNo) {
      return
    }

    const fetchData = async () => {
      const response: InpatientPatientDetailsResponseType =
        await getInpatientPatientDetails(admissionNo)
      const forApprovalCountResponse: GetProgressNotesForApprovalResponseType =
        await getProgressNotesForApprovalCount(admissionNo)
      const diagnosisResponse: GetDiagnosisResponseType =
        await getInpatientPatientDiagnosisDetails(admissionNo)

      setData(response.data)
      setForApprovalCount(forApprovalCountResponse.data.total_count)
      setDiagnosisData(diagnosisResponse.data)

      await fetchCoDoctors()

      setIsLoading(false)
    }

    fetchData()
  }, [router.isReady, admissionNo])

  useEffect(() => {
    const fetchDischargeInstructionsLists = async () => {
      if (data) {
        const historicalResponse: GetInPatientHistoricalDischargeInstructionResponseType =
          await getInPatientHistoricalDischargeInstructions(data.patient_no)
        const dischargeInstructionForApproval: GetInPatientDischargeInstructionRetrieveForApprovalResponseType =
          await getInPatientDischargeInstructionRetrieveForApproval(
            data.admission_no,
          )
        setHistoricalDischargeInstructions(historicalResponse.data || [])
        setPendingHistoricalDischargeInstructions(
          dischargeInstructionForApproval.data ||
            defaultInPatientHistoricalDischargeInstructionsValue,
        )
      }
    }

    fetchDischargeInstructionsLists()
  }, [data])

  if (isLoading || !data) {
    return (
      <ContentContainer
        title="Patient Information"
        hasTitleButton={false}
        contentClassName="!bg-transparent !px-0">
        <SkeletonDokiPatientInfoLayout />
      </ContentContainer>
    )
  }

  const handleProfessionalFeeButtonClick = () => {
    setInPatientData(data)
    if (data.payvenue == null) {
      router.push(DOCTOR_PORTAL_URL.PROFESSIONAL_FEE(admissionNo))
    } else {
      router.push(DOCTOR_PORTAL_URL.PROFESSIONAL_FEE_VIEW(admissionNo))
    }
  }

  const handleViewResultsClick = () => {
    router.push(
      `${DOCTOR_PORTAL_URL.INPATIENT_DIAGNOSTIC_RESULTS}/${data.patient_no}?admission_no=${data.admission_no}`,
    )
  }

  const handleViewProgressNotesClick = () => {
    router.push(`${DOCTOR_PORTAL_URL.INPATIENT_PROGRESS_NOTES}/${admissionNo}`)
  }

  const getAdmittingDiagnosis = (
    admitting_diagnosis?: string,
    admitting_diagnosis2?: string,
  ): string => {
    if (admitting_diagnosis) {
      return admitting_diagnosis
    }

    if (admitting_diagnosis2) {
      return admitting_diagnosis2
    }

    return '-'
  }

  const admittingDiagnosis: string = getAdmittingDiagnosis(
    diagnosisData?.admitting_diagnosis,
    diagnosisData?.admitting_diagnosis2,
  )
  const doctorList: DoctorListItemType[] = coDoctors.map(
    ({
      dr_code,
      first_name,
      last_name,
      status,
      status_code,
      is_transferred,
    }: InPatientDoctorDetailsType) => ({
      dr_code,
      first_name,
      last_name,
      status,
      status_code,
      is_transferred,
    }),
  )

  return (
    <ContentContainer
      title="Patient Information"
      hasTitleButton={false}
      contentClassName="!bg-transparent !px-0">
      <div className="flex gap-5">
        <div className="patient-column-container">
          <InPatientDetailsCard {...data} />
          <ProfessionalFeeButtonCard
            showIcon={data.payvenue != null}
            onClick={handleProfessionalFeeButtonClick}
          />
          <CollapsibleCard
            header="Admitting Diagnosis"
            description={admittingDiagnosis}
          />
          <ButtonCard
            header="Diagnostic Results"
            title="View Results"
            onClick={handleViewResultsClick}
          />
          {forApprovalCount ? (
            <ButtonCard
              header="Progress Notes"
              title="View Progress Notes"
              onClick={handleViewProgressNotesClick}>
              <PendingProgressNotes count={forApprovalCount} />
            </ButtonCard>
          ) : (
            <ButtonCard
              header="Progress Notes"
              title="View Progress Notes"
              onClick={handleViewProgressNotesClick}
            />
          )}

          <HistoricalDischargeInstructionCard
            title="Historical Discharge Instruction"
            historicalVisits={historicalDischargeInstructions}
            admissionNo={admissionNo}
          />
          <DischargeInstructionForApprovalCard
            title="Discharge Instruction for Approval"
            dischargeForApproval={pendingHistoricalDischargeInstructions}
          />
          {data?.for_discharge_date_time && (
            <CollapsibleCard
              header="Final Diagnosis"
              description={diagnosisData?.final_diagnosis || '-'}
            />
          )}
        </div>
        <div className="w-2/5">
          {isLoading || isCoDoctorsLoading ? (
            <SkeletonCardList rowCount={1} listCount={14} />
          ) : (
            <PatientDoctorsListCard
              admission_no={admissionNo}
              doctorList={doctorList}
              onTransferSuccess={fetchCoDoctors}
            />
          )}
        </div>
      </div>
    </ContentContainer>
  )
}

export default InpatientPatientDetailsPage
