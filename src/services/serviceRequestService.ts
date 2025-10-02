/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 23rd 2025, 5:12:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:55:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { ACTIVE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getServiceRequests = async ({
  patientId,
  siteTypeId,
  recordStatus = ACTIVE,
}: GetServiceRequestsRequestType): Promise<
  GetServiceRequestsResponseType[]
> => {
  try {
    // TODO: pending filters & pagination
    const { data, status } = await api.post(endpoints.SERVICE_REQUEST, {
      patientId,
      siteTypeId,
      recordStatus,
    })

    if (status === HttpStatusCode.Ok) {
      return data.data
    }

    return []
  } catch (error: any) {
    console.error(
      'Get Active Service Requests error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}
