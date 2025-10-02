/*
 * Created Date: June 19th 2025, 8:47:34 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 8:46:08 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type ProfessionalFeeModeType = 'OK' | 'PF' | 'PF OK'

type InPatientDetailsType = {
  admission_no: string
  patient_no: string
  last_name: string
  first_name: string
  middle_name: string
  admission_date: string
  discharged_date: string | null
  room_no: string
  floor_desc: string
  admission_status: string
  site: string
  dr_code: string
  doctor_status_code: string
  doctor_status: string
  doctor_prof_fee: number
  is_vat: string | null
  selected_payvenue: string | null
  payvenue: string | null
  is_posted: boolean | null
  remarks: string | null
  dob: string
  age: number
  gender: string
  for_discharge_date_time: string | null
  length_of_stay: string
}

type GetInpatientListResponseType = {
  data: InPatientDetailsType[]
  message: string
  is_ok: boolean
}

interface InPatientDataType extends InPatientDetailsType {
  philhealth_membership: string | null
  is_senior: string
  is_pwd: string
  insurance_company: string | null
  insurance_hmo: string | null
  insurance_consultant: string
  insurance_others: string | null
  manage_from: string
  manage_to: string
}

type InpatientPatientDetailsResponseType = {
  data: InPatientDataType | null
  message: string
  isOK: boolean
}

type GroupedByFloorType = {
  floorDescription: string
  data: InPatientDetailsType[]
}

type GetInPatientCoDoctorsResponseType = {
  data: InPatientDoctorDetailsType[]
  message: string
  isOK: boolean
}

type GetInPatientProgressNotesResponseType = {
  data: string[]
  message: string
  isOK: boolean
}

type ResiNotesType = {
  account_no: string
  event_date: string
  resi_code: string
  resi_name: string
  number_of_notes: number
  number_of_approved_notes: number
  number_of_ap_approved_notes: number
  dr_code: string
}

type ProgressNotesDataType = {
  account_no: string
  event_date: string
  status: string | null
  approved_by: string | null
  approved_by_name: string | null
  date_approved: string | null
  username: string
  resi_code: string
  resi_notes: ResiNotesType[]
}

type GetProgressNotesPerAdmissionResponse = {
  data: ProgressNotesDataType[]
  message: string
  isOK: boolean
}

type ProgressNotesPerDayRequestType = {
  account_no: string
  event_date: string
}

type SoapType = {
  trans_no: number
  note_id: number
  note_type: string
  notes: string
}

type ProgressNotesPerDayDataType = {
  trans_no: number
  account_no: string
  event_date: string
  event_time: string
  status: string | null
  user_created: string
  date_created: string
  user_updated: string | null
  date_updated: string | null
  is_approve: number
  user_dept_code: string
  username: string
  dr_code: string
  ap_dr_code: string
  prog_notes_date_approved: string
  ap_prog_notes_date_approved: string
  soap: SoapType[]
}

type GetProgressNotesPerDayResponseType = {
  data: ProgressNotesPerDayDataType[]
  message: string
  isOK: boolean
}

type GroupedProgressNotesByDateType = {
  date: string
  data: ProgressNotesPerDayDataType[]
}

type ProgressNotesPerDaySummaryDataType = {
  trans_no: number
  account_no: string
  event_date: string
  summary: string | null
  user_created: string
  date_created: string
  user_updated: string | null
  date_updated: string | null
  summary_status: string | null
}

type GetProgressNotesPerDaySummaryResponseType = {
  data: ProgressNotesPerDaySummaryDataType | null
  message: string
  isOK: boolean
}

type GetProgressNotesForApprovalResponseType = {
  data: { total_count: number }
  message: string
  is_ok: boolean
  total_records: number
}

type InPatientDoctorDetailsType = {
  admission_no: string
  dr_code: string
  birthdate: string
  license_no: string
  first_name: string
  middle_name: string
  last_name: string
  dept_short_desc: string
  mobile_no: string
  city_no: string | null
  email_add: string
  site: string
  status_code: string
  status: string
  no_of_days_manage: number
  is_transferred?: string | null
}

type DoctorListItemType = {
  dr_code: string
  first_name: string
  last_name: string
  status: string
  status_code?: string
  is_transferred?: string | null
}

type InPatientHistoricalDischargeInstructionsType = {
  account_no: string
  name: string
  age: number
  sex: string
  birthdate: string
  patient_no: string
  room_no: string
  attending_physician: string
  diagnosis: string
  date_admitted: string
  date_discharged: string
  care_required: string
  ff_up_visit_dr1: string | null
  ff_up_visit_dr2: string | null
  ff_up_visit_date1: string | null
  ff_up_visit_date2: string | null
  lab_ff_up1: string | null
  lab_ff_up2: string | null
  lab_ff_up_date1: string | null
  lab_ff_up_date2: string | null
  proc_ff_up1: string | null
  proc_ff_up2: string | null
  proc_ff_up_date1: string | null
  proc_ff_up_date2: string | null
  prepared_by: string
  instructions_given_by: string | null
  received: string | null
  station: string
  user_created: string
  date_created: string
  user_updated: string | null
  date_updated: string | null
  printed: number
  user_printed: string | null
  date_printed: string | null
  ap_dr_code: string | null
  resi_dr_code: string | null
  care_diet: string | null
  care_activity: string | null
  care_others: string | null
  ds_status: string | null
}

type GetInPatientHistoricalDischargeInstructionResponseType = {
  data: InPatientHistoricalDischargeInstructionsType[]
  message: string
  isOK: boolean
}

type GetInPatientDischargeInstructionRetrieveForApprovalResponseType = {
  data: InPatientHistoricalDischargeInstructionsType
  message: string
  isOK: boolean
}

type GetInPatientDischargeInstructionsRetrieveResponseType = {
  data: InPatientHistoricalDischargeInstructionsType[]
  message: string
  isOK: boolean
}

type DischargeInstructionPdfFileResponseType = {
  data: Blob | null
  message: string
  isOK: boolean
}

type DischargeInstructionApprovedRevokedType = {
  patient_no: string
  account_no: string
  name: string
  room_no: string
  date_admitted: string
  ap_dr_code: string
  ds_approve_by: string
  ds_approve_name: string
  ds_approve_date: string
  resi_dr_code: string | null
  resi_ds_approved_by: string | null
  resi_ds_approve_name: string | null
  resi_ds_approve_date: string | null
  ds_status: string
}

type DischargeInstructionApprovedRevokedResponseType = {
  data: DischargeInstructionApprovedRevokedType
  message: string
  is_ok: boolean
}

type DischargeInstructionReturnRevisionResponseType = {
  status: number
  message: string
}

type DischargeInstructionRevisionHistoryResponseType = {
  data: RevisionNoteHistoryType[]
  message: string
  is_ok?: boolean
  total_records?: number
  page_number?: null
  page_size?: null
  total_pages?: null
  has_next_page?: null
  has_previous_page?: null
}

type RevisionNoteHistoryType = {
  trans_no: number
  trans_type: string
  account_no: string
  msg: string
  dr_code: string
  read_flg: string
  date_created: string
  resi_code: null
}

type AdmissionStatusType = {
  code: string
  description: string
}

type ERPatientType = {
  admission_no: string
  patient_no: string
  chief_complaint: string
  last_name: string
  first_name: string
  middle_name: string
  admission_date: string
  discharged_date: string | null
  room_no: string
  admission_status: string
  site: string
  er_bed: string
  er_bed_text: string
  dr_code: string
  doctor_status_code: string
  doctor_status: string
  doctor_prof_fee: number
  is_vat: string | null
  is_senior: string
  is_pwd: string
  selected_payvenue: string | null
  payvenue: string | null
  is_posted: number
  remarks: string | null
  dob: string
  age: number
  gender: string
  for_discharge_date_time: string | null
  ip_no: string
  admission_date_iso: string
}

type GetERPatientListResponseType = {
  data: {
    admission_status: AdmissionStatusType[]
    doki_er_pf_list_model_lists: ERPatientType[]
  } | null
  message: string
  is_ok: boolean
  total_records: number
}

type ERPatientCoDoctorType = {
  admission_no: string
  dr_code: string
  birthdate: string
  license_no: string
  first_name: string
  middle_name: string
  last_name: string
  dept_short_desc: string
  mobile_no: string
  city_no: string | null
  email_add: string
  site: string
  status_code?: string
  status: string
  no_of_days_manage: number
  is_transferred?: string | null
}

type ERPatientInformationDataType = {
  erpatiet_details: ERPatientType
  patients_co_doctors_model_list: ERPatientCoDoctorType[]
}

type GetERPatientInformationResponseType = {
  data: ERPatientInformationDataType | null
  message: string
  is_ok: boolean
  total_records: number
}

interface IPatientCardHeaderProps {
  admission_no?: string
  last_name: string
  first_name: string
  middle_name: string
  dob: string
  age: number
  gender: string
  approval_status?: string
  displayMode?: ProfessionalFeeModeType | null
  isFinalDxMedCert?: boolean
  rework_dx_flg?: string
}

interface ProgressNotesHistoryData extends InPatientDetailsType {
  for_discharge_date_time: string | null
  number_of_notes_for_approval: number
  number_of_ap_approved_notes: number
  total_progress_notes: number
}

type GetProgressNotesHistoryResponseType = {
  data: ProgressNotesHistoryData[]
  message: string
  is_ok: boolean
  total_records: number
}
type ProfessionalFeePayVenue = (typeof PAY_VENUE)[keyof typeof PAY_VENUE]

type InPatientProfessionalFeeData = {
  isSenior?: boolean
  isPWD?: boolean
  payVenue?: string
  isInsuranceCoordinator?: string
  isPatientSeen?: string
  amount?: string
  isVat?: boolean
}

type ProfessioFeeScreenContext = 'view' | 'review' | 'update' | 'landing'

type ProfessionalFeeSpielParams = {
  amount: number
  isSenior?: boolean
  addVAT?: boolean // only matters if not senior
  screen?: ProfessioFeeScreenContext
}

type ProfessionalFeeSpielCondition = {
  condition: (params: ProfessionalFeeSpielParams) => boolean
  spiel: string[]
}

type ProfessionalFeeSpielMap = Record<PayVenue, SpielCondition[]>

type SaveProfessionalFeeRequestType = {
  admission_no: string
  doctor_status_code: string
  doctor_prof_fee: number
  is_vat: string
  selected_payvenue: string
  payvenue: string
  site: string
  room_no: string
  old_prof_fee: number
}

type SaveProfessionalFeeResponseType = {
  is_success: boolean
  error_message: string | null
  data: string
}

type MedicalAbstractDataType = {
  patient_no: string
  account_no: string
  name: string
  room_no: string
  date_admitted: string
  ap_dr_code: string
  abstract_approve_by: string | null
  abstract_approve_by_name: string | null
  abstract_approve_date: string | null
  resi_dr_code: string | null
  resi_abstract_approved_by: string | null
  resi_abstract_approve_by_name: string | null
  resi_abstract_approve_date: string | null
  ctr: string
  abstract_status: string
}

type GetMedicalAbstractListResponseType = {
  data: MedicalAbstractDataType[]
  message: string
  is_ok: boolean
  total_records: number
}

type FinalDxMedCertPatientType = {
  discharge_no: string
  admission_no: string
  patient_name: string
  final_diagnosis: string
  site: string
  room_no: string
  gender: string
  age: number
  birthdate: string
  admission_date: string
  admission_status: string
  approval_status: string
  rework_dx_flg: string | null
  revision_dx_remark: string
  discharge_order_date: string
  onSignedAndApproved?: () => void
}

type GetFinalDxMedCertListResponseType = {
  data: FinalDxMedCertPatientType[]
  message: string
  is_ok: boolean
  total_records: number
}

type MedicalCertificateReturnRevisionResponseType = {
  is_success: boolean
  error_message: string | null
  data: string
}

type ViewMedicalCertificatePdfFileResponseType = {
  data: Blob | null
  message: string
  isOK: boolean
}

type GetDoctorSavedSignatureResponseType = {
  signature: string
  message: string
  is_ok: boolean
}

type UpdateDoctorSignatureResponseType = {
  message: string
  is_ok: boolean
}

type ToCoverInpatientDoctorDetailsType = {
  dr_code: string
  dr_fullName: string
}

type TransferToCoverApprovedRevokedResponseType = {
  is_success: boolean
  error_message: null
  data: string
}

type ViewMedicalAbstractPDFResponseType = {
  data: Blob | null
  message: string
  isOK: boolean
}

type MedicalAbstractReturnRevisionResponseType = {
  is_success: boolean
  error_message: string | null
  data: string
}

type HelpDataType = {
  id: number
  name: string
  description: string
  image_url: string
}

type GetHelpListResponseType = {
  data: HelpDataType[]
  message: string
  is_ok: boolean
  total_records: number
}
