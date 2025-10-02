/*
 * Created Date: January 16th 2025, 6:34:03 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 23rd 2025, 5:40:39 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type GetDepartmentsRequestType = {
  siteId?: string
  query?: string
}

type DepartmentDetailsType = {
  departmentId: string
  description: string
  iconUrl: string
  siteId: number
}

interface GroupedDepartmentDetailsType extends DepartmentDetailsType {
  siteId: number[]
}

type SiteDetailsType = {
  siteId: number
  siteName: string
}

type GetDepartmentsResponseType = {
  departments: GroupedDepartmentDetailsType[]
  sites: SiteDetailsType[]
}

interface GetDepartmentServicesRequestType extends GetDepartmentsRequestType {
  departmentId: string | string[] | undefined
}

type DepartmentService = {
  id: number
  name: string
  preparation: string
  turnaroundTime: string
  site: string
  hisSiteCode?: string
  serviceId?: string
  siteId: number
  isPackage?: string
  isAppointment?: boolean
  isPrescription?: string
  serviceRequestDiagnosticId?: number
}

interface GetDepartmentServicesResponseType extends PaginationDetailsType {
  data: DepartmentService[]
}

type GetDepartmentServiceDetailsResponseType = {
  serviceId?: number | string | null
  preparation?: string | string[] | null
  department?: string
  estimatedTAT?: string | null
  siteDescription?: string
  siteCode?: string
  price?: number
  roomInfo?: string
  description?: string
  isPackage?: string
  isAppointment?: boolean
  packageDetails?: { description: string }[] | null
  isPxiOnline?: string
  isPrescription?: string
  masterType?: string
}
