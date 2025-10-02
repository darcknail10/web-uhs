/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 31st 2025, 4:12:55 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:56:21 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getSites = async (): Promise<GetSiteDataResponseType[]> => {
  try {
    const { data, status } = await api.get(endpoints.SITE)
    if (status === HttpStatusCode.Ok) {
      return data.data
    }

    return []
  } catch (error: any) {
    console.error(
      'Get Site Requests error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const getSiteTypes = async (): Promise<
  GetSiteTypesDataResponseType[]
> => {
  try {
    const { data, status } = await api.get(endpoints.SITE_TYPE)

    if (status === HttpStatusCode.Ok) {
      return data.data
    }

    return []
  } catch (error: any) {
    console.error(
      'Get Site Types Requests error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

type MySite = { siteId: number; siteName: string }
type SitesResponseDataType = MySite[]

export const getSiteWithAll = async (): Promise<SitesResponseDataType> => {
  try {
    const { data, status } = await api.get(`${endpoints.SITE}?withAll=true`)

    if (status === HttpStatusCode.Ok) {
      return data.data
    }

    return []
  } catch (error: any) {
    console.error(
      'Get Site Types Requests error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const getSite = async (): Promise<SitesResponseDataType> => {
  try {
    const { data, status } = await api.get(endpoints.SITE)

    if (status === HttpStatusCode.Ok) {
      return data.data
    }

    return []
  } catch (error: any) {
    console.error(
      'Get Site Types Requests error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}
