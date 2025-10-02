/*
 * Created Date: February 13th 2025, 4:45:25 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: April 16th 2025, 3:38:43 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

type GetPatientDTRRequestType = {
  patientId: string
  status: number
}

type CreateDTRRequestType = {
  doctorCode: string
  noteToHospital: string
  admittingDiagnosis: string
  dTRPhotos: (string | File)[]
  appointmentDate: Date
  roomID: string
}

type CreateDTRDataResponseType = {
  data: { result: string }
  hasData: boolean
  message: string
}

interface CreateDTRResponseType {
  data: CreateDTRDataResponseType
}

type GetDTRRequestDetailsType = {
  serviceRequestId: string
}

type GetDTRDataResponseType = {
  serviceRequest: ServiceRequestData
  physician: PhysicianData
  roomType: string
  dtrOrder: string
  notes: string
  prices: string
  siteDesription: string
}

type GetDTRResponseType = {
  data: GetDTRDataResponseType
  hasData: boolean
  message: string
}

type ServiceRequestDataType = {
  serviceRequestId: number
  description: string
  schedule: string
  siteCode: string
  requestNo: string
  posNumber: string | null
  status: string
  serviceType: number
  iconUrl: string | null
}

type PhysicianClinicDataType = {
  SiteDescription: string
  building: string
  roomNo: string
  schedule: string
  contactNo: string
  secretary: string
  remarks: string
}

type PhysicianDataType = {
  firstName: string
  middleName: string
  lastName: string
  doctorCode: string
  specialization: string
  subSpecialization: string
  clinics: PhysicianClinicDataType[]
}

type GetPatientServiceRequest = {
  patientId: string
  requestNo: string
  appointmentDate: string
  timeSlotId: number
  serviceType: number
  serviceRequestStatus: number
  notes: string | null
  siteId: number
  site: string | null
  createdBy: string
  createdDate: string
  modifiedBy: string | null
  modifiedDate: string | null
  recordStatus: number
}

type GetPatientDTRAdmission = {
  serviceRequestDTRAdmissionId: number
  serviceRequestId: number
  roomId: number
  room: string | null
  doctorCode: string
  doctorName: string
  admittingDiagnosis: string
  notes: string
  dtrOrderFile: string | null
  roomNo: string | null
  dtrFiles: string[]
}

type GetPatientAppointmentStatus = {
  appointmentStatusId: number
  appointmentStatus: string
}

type GetPatientServiceType = {
  serviceTypeId: number
  serviceType: string
}

type GetPatientAppointmentDataType = {
  serviceRequest: GetPatientServiceRequest
  dtrAdmission: GetPatientDTRAdmission
  appointmentStatus: GetPatientAppointmentStatus
  serviceType: GetPatientServiceType
  dtrFiles: string[]
}
