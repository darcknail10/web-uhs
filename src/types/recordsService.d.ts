/*
 * Created Date: February 13th 2025, 11:05:36 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: September 11th 2025, 5:28:20 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

type NewSortValueDataType = {
  departmentId: number | string
  siteId: number
  description: string
  iconUrl: string
  title?: string
  siteIds?: number[]
  displayName?: string
}

type GetRecordsDiagnosticsResultDepartmentData = {
  filters: string[]
  filterRefId: {
    [key: string]: number
  }
  departments: NewSortValueDataType[]
  sites: Site[]
}

type DiagnosticsResult = {
  // Laboratory
  // Neurophysiology
  // Pulmonary
  // Endocopy
  // Cytology
  ExamCode: string
  ExamType: string
  dept_code: string
  dept_description: string
  product_name: string
  Date_Performed: string
  Request_No: string
  Patient_No: string
  Account_No: string
  Print_Ctr: string | null
  site: string
  // Radiology
  examCode: string
  examType: string
  dept_code: string
  dept_description: string
  product_name: string
  date_Performed: string
  Date_Perform: string
  request_No: string
  print_Ctr: number
  patient_No: string
  account_No: string
  site: string
  ACCOUNT_NO: string
  DATE_PERFORM: string
  DEPT_CODE: string
  DEPT_DESCRIPTION: string
  EXAMCODE: string
  EXAMTYPE: string
  PATIENT_NO: string
  PRODUCT_NAME: string
  REQUEST_NO: string
  SITE: string
  // Cardiology
  request_No: string
  patient_No: string
  exam_Description: string
  examType: string
  exam_Code: string
  exam_No: string | null
  exam: string
  date_Exam: string
  release_Date: string
  site: string
  subclass: string | null
  identifier: string
  accession_No: string
}

type Department = {
  departmentId: number | string | undefined
  siteId: number
  description: string
  iconUrl: string
  title?: string
}

type AllDischargeDataType = {
  account_no: string
  ap_dr_code: string
  date_admitted: string
  ds_approve_by: string
  ds_approve_date: string
  ds_approve_name: string
  ds_status: string
  name: string
  patient_no: string
  resi_dr_code: string
  resi_ds_approve_by?: string
  resi_ds_approve_date?: string
  resi_ds_approve_name?: string
  room_no: string
  isOutPatient: boolean
  date_discharged?: string
}

type SoaDataType = {
  account_No: string
  account_Type: string
  admission_Date: string
  admission_Status: string
  date_Updated: string
  direct_File: string
  discharged_Date: string
  site: string
  site_Desc: string
}

type AllMedRecordsDataTypes = {
  patient_no: string
  accountNo: string
  site: string
  admissionDate: string
  dischargedDate: string
  roomNo: string
  type: string
  site_Desc: string
}

type GetAccountNumbersDataResponseType = {
  patient_no: string
  accountNo: string
  site: string
  admissionDate: string
  dischardgedDate: string
  roomNo: string
  type: string
  doctorCode: string
}

type AdminMedRecordSiteType = {
  id: number
  site: string
}

type AdminMedRecordStatusType = {
  id: number
  status: string
}

type AdminMedicalRecords = {
  requestId: string
  requestNo: string
  accountNo: string
  patientName: string
  mobileNo: string
  site: string
  siteId: number
  listOfMedicalRecords: string
  attendingPhysician: string
  status: string
  statusId: number
  birthDate: string
  createdAt: string
}

type AdminMedRecordsTableColumns =
  | 'requestId'
  | 'requestNo'
  | 'accountNo'
  | 'patientName'
  | 'mobileNo'
  | 'site'
  | 'listOfMedicalRecords'
  | 'attendingPhysician'
  | 'status'
  | 'createdAt'

type AdminMedRecordDetails = AdminMedicalRecords & {
  procedureConsent: AdminMedRecordFile[]
  dischargeInstruction: AdminMedRecordFile[]
  medicalAbstract: AdminMedRecordFile[]
  medicalCertificate: AdminMedRecordFile[]
  operativeRecord: AdminMedRecordFile[]
  patientDataSheet: AdminMedRecordFile[]
  attendingPhysician: string
  note: string
}

type AdminMedRecordFile = {
  id: string
  name: string
  status: string
  dateRequested: string
  dateReleased: string
}

type AdminMedRecordFileDetails = {
  fileName: string
  fileNameUri: string
  blob: string
}

type AdminRecordRequestFulfillmentForm = {
  notes?: string
  orderDetailsLists?: {
    accountNo: string
    orderStatus: number | string
    orders: {
      orderId?: number
      files?: FileUploadType[]
    }[]
  }[]
}

type AdminMedRecordsUpdateDetailRequestType = {
  requestId: string
  notes: string
  orderDetailsLists: {
    accountNo: string
    orderStatus: number
  }[]
}

interface GetMedicalRecordsResponseType extends PaginationDetailsType {
  data: AdminMedicalRecords[]
}

type AdminMedRecordsTableSearchFilterForm = {
  requestNo: string
  accountNo: string
  patientName: string
  site: string[]
  status: string
}

type AdminMedRecordsFiltersResponseType = {
  isSuccess: boolean
  errorMessage: null
  data: AdminMedRecordsFilterData | null
}

type AdminMedRecordsFilterData = {
  sites: AdminMedRecordsFilterSiteType[]
  statuses: AdminMedRecordsFilterStatusType[]
}

type AdminMedRecordsFilterSiteType = {
  id: number
  site: string
}

type AdminMedRecordsFilterStatusType = {
  id: number
  status: string
}

type AdminMedRecordDetailResponseType = {
  isSuccess: boolean
  errorMessage: null | string
  data: AdminMedRecordAccountData
}

type AdminMedRecordAccountData = {
  requestId: number
  requestNo: string
  notes: string
  orderDetailsList: AdminMedRecordOrderDetailsList[]
}

type AdminMedRecordOrderDetailsList = {
  accountNo: string
  attendingPhysician: string
  patientName: string
  birthDay: Date
  site: string
  siteId: number
  status: string
  statusId: number
  mobileNo: string
  listOfMedicalRecordsDto: AdminMedRecordDtoList[]
  serviceRequestStatuses: AdminMedRecordServiceRequestStatus[]
}

type AdminMedRecordDtoList = {
  id: number
  serviceRequestMedRecId: number
  medicalRecordType: number
  filePath: null
  descriptions: string
  listOfMedicalRecordsOrderFile: AdminMedRecordOrderFile[]
}

type AdminMedRecordOrderFile = {
  id: number
  filePath: string
  medicalRecordOrderId: number
}

type AdminMedRecordServiceRequestStatus = {
  code: number
  description: string
}

type AdminUpdateMedRecordsResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: string | null
}

type MedicalRecordsOrdersList = {
  filePath: string
  medicalRecordType: number
  medicalRecordTypeDescription: string
  orderStatus: number
  orderStatusDescription: string
  serviceRequestMedRecId: number
}

type MedicalRecordsDetails = {
  appointmentDate: string
  notes: string
  patientId: string
  requestNo: string
  serviceRequestId: string
  serviceRequestStatus: string
  serviceRequestStatusDescription: string
  serviceType: string
  timeSlot: string
}

type MedicalRecordsSite = {
  address: string
  contact: string
  description: string
  hisSiteCode: string
  rooms: string
  siteCode: string
  siteId: number
  siteName: string
  siteType: number
  storeHours: string
}

type MedicalRecordsOrders = {
  id: number
  accountNo: string
  orderAccountStatus: number
  orderAccountStatusDescription: string
  medicalRecordOrders: MedicalRecordsOrdersList[]
}

type GetMedicalRecordDetailsDataType = {
  serviceRequest: MedicalRecordsDetails
  serviceRequestMedicalRecords: MedicalRecordsOrders[]
  site: MedicalRecordsSite
}

type GetMedicalRecordDetailsResponseType = {
  data: GetMedicalRecordDetailsDataType | null
  hasData: boolean
}

type MedicalRecordsType = {
  id: number
  name: string
}

type MedicalRecordsRequestType = {
  siteId: number
  accountNo: string
  medicalRecordType: number
}

type CreateMedicalRecordsRequestType = {
  orderdetailslists: MedicalRecordsRequestType[]
}

type CreateMedicalRecordsResponseType = {
  serviceRequestId: number
  isSuccess: boolean
  message: string
}

type GetAllCompletedMedRecordRequestType = {
  patientId: string
}

type GetAllCompletedMedRecordByAccountRequestType = {
  accountNo: string
}

type GetAllCompletedMedRecordByAccountResponseType = {
  data: CompletedMedRecordByAccountDataType | null
  message: string
  isOK: boolean
}

type CompletedMedRecordByAccountDataType = {
  serviceRequestId: number
  requestNo: string
  accountNo: string
  attendingPhysician: string
  status: string
  siteCode: string
  serviceType: number
  iconUrl: string
  dischargeDate: null
  orders: CompletedMedRecordOrderType[]
}
type CompletedMedRecordOrderType = {
  id: number
  serviceRequestMedRecId: number
  medicalRecordType: number
  filePath: null
  orderStatus: number
  medicalRecordOrderFile: CompletedMedRecordOrderFileType[]
}

type CompletedMedRecordOrderFileType = {
  id: number
  medicalRecordOrderId: number
  filePath: string
}

type UploadMedicalRecordRequestType = {
  requestId: string
  accountNo: string
  orderId: number
  files: FileUploadType[]
}

type UploadMedicalRecordResponseType = {
  isSuccess: boolean
  errorMessage: string | null
}

type DeleteMedicalRecordResponseType = {
  isSuccess: boolean
  errorMessage: string | null
}
