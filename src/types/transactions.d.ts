/*
 * Created Date: January 31st 2025, 2:30:28 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 20th 2025, 3:15:26 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type GetServiceRequestsRequestType = {
  patientId: string
  siteTypeId: number
  recordStatus?: number
}

type GetServiceRequestsResponseType = {
  serviceRequestId: string
  description: string
  status: string
  statusDescription: string
  siteCode: string
  schedule: string
  iconUrl: string | null
  serviceType: number
  requestNo: string
  referenceId: string | null
  requests?: AppointmentRequestType[]
  startTime: string
  endTime: string
}
