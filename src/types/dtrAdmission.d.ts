/*
 * Created Date: February 10th 2025, 11:07:42 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 11th 2025, 5:32:33 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

type AdminDtrAdmissionList = {
  data: AdminDtrAdmission[]
  pagination: PaginationDetailsType
}

type AdminDtrAdmission = {
  requestId: string
  requestNo: string
  patientName: string
  mobileNo: string
  site: AdminDtrAdmissionSiteType | string
  admissionDate: string
  admissionTime: string
  admissionTimeId: number
  admissionDiagnosis: string
  attendingPhysician: string
  typeOfRoom: string
  status: AdminDtrAdmissionStatusType | number
  noteToHospital: string
  notes: string
  serviceRequestStatuses: { description: string; code: number }[]
  timeSlots: AdminDtrAvailableTimeSlots[]
  roomNo: string
  orderFiles: AdminDTRAdmissionOrderFile[]
  createdAt: string
}

type AdminDtrAdmissionSiteType = {
  id: number
  site: string
}

type AdminDtrAdmissionStatusType = {
  id: number
  status: string
}

type AdminDTRAdmissionOrderFile = {
  fileName: string
  fileNameUri: string
}

type AdminDtrAdmissionTableColumns = keyof AdminDtrAdmission

type AdminDtrAdmissionFulfillmentForm = {
  roomNo: string
  status: number
  notes: string
  timeSlotId: number
}

interface GetCXiDTRAdmissionsResponseType extends PaginationDetailsType {
  data: AdminDtrAdmission[]
}

type GetAdminGetDtrRequestDetailResponseType = {
  data: AdminDtrAdmission
}

type AdmissionDetailsResponseType = {
  data: null | string
  isSuccess: boolean
  errorMessage: string
}

type AdmissionUpdateType = {
  requestId: number
  status: number
  roomNo: string
  timeSlotId: number
  notes: string
}

type AdminDtrAvailableTimeSlots = {
  timeSlotId: number
  startTime: string
  endTime: string
}

type AdminDtrTableSearchFilterForm = {
  requestNo: string
  patientName: string
  site: string[]
  status: string
}

type AdminDtrFiltersResponseType = {
  isSuccess: boolean
  errorMessage: null
  data: AdminDtrFilterData | null
}

type AdminDtrFilterData = {
  sites: AdminDtrFilterSiteType[]
  statuses: AdminDtrFilterStatusType[]
}

type AdminDtrFilterSiteType = {
  id: number
  site: string
}

type AdminDtrFilterStatusType = {
  id: number
  status: string
}
