/*
 * Created Date: January 27th 2025, 4:24:15 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 11th 2025, 3:26:54 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

type GetDoctorsDirectoryDetailsType = {
  doctorCode: string
  doctorsName: string
  specializationId: string
  specialization: string
  subSpecializationId: string
  subSpecialization: string
  availability: string | null
  site: number
  urlIcon: string | null
}

interface GetDoctorsDirectoryResponseType extends PaginationDetailsType {
  data: GetDoctorsDirectoryDetailsType[]
}

type DoctorClinicListType = {
  SiteDescription: string
  building: string
  roomNo: string
  schedule: string
  contactNo: string
  secretary: string
  remarks: string
  schedule: ''
}

type GetDoctorProfileResponseType = {
  name: string
  specialization: string
  subSpecialization: string | undefined
  clinics: DoctorClinicListType[]
}

interface DoctorFilterType extends FilterDetailsType {
  fieldName: 'DoctorsName' | 'Availability' | 'Site' | 'SpecializationId'
}

type DoctorSubSpecializationType = {
  subSpecializationId: string
  subSpecializationDesc: string
}

type DoctorSpecializationResponseType = {
  specializationId: string
  specializationDesc: string
  subSpecialization: DoctorSubSpecializationType[]
}

type DoctorDetailsType = {
  patientNo: string
  firstName: string
  contactNo: string
  emailAddress: string
  lastName: string
  gender: string
  birthdate: undefined | Date
  middleName: string
  userName: string
  avatar: string
  iconUrl: string
  // For Doctors only
  doctorCode: string
  nationality: string
  title: string
  ptrNumber: string
  s2Number: string
  mainSpeciality: string
  subSpeciality: string
  others?: string
  prcLicenseExpiry: string
  prcLicenseExpirationDaysLeft: string
  phicAccreditationExpiry: string
  phicAccreditationExpirationDaysLeft: string
}

interface IDoctorDetails {
  doctorProfile: DoctorDetailsType
  hasHydrated: boolean
}

type DoctorDetailsResponseType = {
  patient_No: string
  first_Name: string
  contact_No_1: string
  email_Address: string
  last_Name: string
  gender: string
  birthdate: undefined | Date
  middle_Name: string
  user_Name: string
  suffix?: string
  // For Doctors only
  doctorCode: string
  nationality: string
  title: string
  ptrNumber: string
  s2Number: string
  mainSpeciality: string
  subSpeciality: string
  others?: string
  iconUrl?: string
  prcLicenseExpiry: string
  prcLicenseExpirationDaysLeft: string
  phicAccreditationExpiry: string
  phicAccreditationExpirationDaysLeft: string
}

type DotorDetailDataType = {
  firstName: string
  middleName: string
  lastName: string
  gender: string
  birthdate: Date | undefined
  contactNo: string
  userName: string
  emailAddress: string
  avatar: string | null
  // For Doctors only
  doctorCode: string
  nationality: string
  title: string
  ptrNumber: string
  s2Number: string
  mainSpeciality: string
  subSpeciality: string
  prcLicenseExpiry: string
  prcLicenseExpirationDaysLeft: string
  phicAccreditationExpiry: string
  phicAccreditationExpirationDaysLeft: string
}

type ProgressNoteType = {
  account_no: string
  event_date: date
  resi_code: string
  trans_no: number
  is_approve: boolean
  dr_status: string
}

type ProgressNoteResponseType = {
  data: boolean
  message: string
  is_ok: boolean
  total_records: number
  page_number?: number | null
  page_size?: number | null
  total_pages?: number | null
  has_next_page?: number | null
  has_previous_page?: number | null
}

type pnCommentsType = {
  resi_code?: string
  trans_no: number
}

type pnInsertCommentsType = {
  commenter_type: string
  account_no: string
  event_date: date
  pn_trans_no: number
  msg: string
  user_created: string
  username?: string
}

type pnCommentResponseType = {
  data: sting[]
  message: string
  is_ok: bolean
  total_records: number
  page_number?: number | null
  page_size?: number | null
  total_pages?: number | null
  has_next_page?: number | null
  has_previous_page?: number | null
}

type MedicalAbstractType = {
  account_no: string
  abstract_approve_by?: string
  abstract_approve_by_name?: string
  doki_signature: string | null
  is_approve: boolean
  abstract_status: string
  ap_dr_code: string
}

type MedicalAbstractResponseType = {
  data: boolean
  message: string
  is_ok: boolean
}

type MedicalAbstractListResponseType = {
  data: RevisionNoteHistoryType[]
  message: string
  is_ok: boolean
  total_records: number
  page_number?: number | null
  page_size?: number | null
  total_pages?: number | null
  has_next_page?: number | null
  has_previous_page?: number | null
}
