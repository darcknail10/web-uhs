/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 26th 2025, 7:36:44 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:25:39 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getHmoList = async (): Promise<GetHMOListResponseType[]> => {
  try {
    const { data } = await api.post(endpoints.HMO_LIST)
    return data?.data?.map(
      (item: { insurance_code: any; insurance_name: any }) => ({
        insuranceCode: item.insurance_code,
        insuranceName: item.insurance_name,
      }),
    )
  } catch (error: any) {
    console.error('Get HMO List error: ', error?.message ?? 'An error occurred')
    return []
  }
}

export const searchHmoByName = async (
  name: string,
): Promise<GetHMOListResponseType[]> => {
  try {
    const { data } = await api.post(endpoints.HMO_LIST_SEARCH_BY_NAME, { name })
    return data?.data?.map(
      (item: { insurance_code: any; insurance_name: any }) => ({
        insuranceCode: item.insurance_code,
        insuranceName: item.insurance_name,
      }),
    )
  } catch (error: any) {
    console.error(
      'Search HMO by Name error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const searchDoctorsByHmo = async (
  code: string,
): Promise<SearchDoctorsByHmoResponseType> => {
  try {
    const { data } = await api.post(endpoints.HMO_LIST_DOCTORS, { code })
    const { doctorsList, site } = data.data
    return {
      doctorsList: doctorsList?.map(
        (item: {
          first_name: string
          middle_name: string
          last_name: string
        }) => `${item.last_name}, ${item.first_name} ${item.middle_name}`,
      ),
      sites: [...site],
    }
  } catch (error: any) {
    console.error(
      'Search doctors by Hmo error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      doctorsList: [],
      sites: [],
    }
  }
}
