/*
 * Created Date: March 12th 2025, 6:38:24 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 24th 2025, 5:16:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { NO, YES } from '@/utils/fixtures'

export const diagnosticDataMaperForServiceList = (
  list: DiagnosticDepartmentsServicesData[],
): DepartmentService[] => {
  return list
    .sort((a, b) => {
      if (a.description < b.description) {
        return -1
      }
      if (a.description > b.description) {
        return 1
      }
      return 0
    })
    .map((item, index) => ({
      id: index,
      name: item.description,
      preparation: item.preparation,
      turnaroundTime: item.estimatedTAT,
      site: item.siteDescription,
      siteId: item.siteId,
      hisSiteCode: item.hisSiteCode,
      serviceId: item.serviceId,
      isPrescription: item.isPrescription ? YES : NO,
      isAppointment: item.isAppointment,
    }))
}

export const DEFAULT_WALKIN_DOCTORS_SELECTION = {
  value: '-1',
  label: 'Walk-in Patient',
}
