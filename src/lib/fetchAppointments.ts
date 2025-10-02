/*
 * Created Date: January 24th 2025, 2:10:09 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 31st 2025, 4:14:07 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { formatServiceRequestData } from '@/lib/utils'
import { getServiceRequests } from '@/services/serviceRequestService'
import { getSiteTypes } from '@/services/siteService'
import { ACTIVE } from '@/utils/fixtures'

const fetchAppointments = async (
  patientId: string,
  recordStatus: number = ACTIVE,
): Promise<AppointmentsByCategoryType[]> => {
  const fetchData: AppointmentsByCategoryType[] = []
  const siteTypes = await getSiteTypes()

  for (const item of siteTypes) {
    const { siteTypeId } = item
    const data = await getServiceRequests({
      patientId,
      siteTypeId,
      recordStatus,
    })

    if (data.length > 0) {
      fetchData.push({
        category: item.name,
        appointments: formatServiceRequestData(data),
      })
    }
  }

  return fetchData
}

export default fetchAppointments
