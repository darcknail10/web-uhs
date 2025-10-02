/*
 * Created Date: February 13th 2025, 8:07:51 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 18th 2025, 9:09:33 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { constants, endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

const apiRecordsConnector: ApiConnector = new ApiConnector(API_MODE.RECORDS)
const apiRecords: AxiosInstance = apiRecordsConnector.api

export const getAllSoa = async ({
  patientId,
}: {
  patientId: string
}): Promise<SoaDataType[]> => {
  try {
    const { data } = await api.post(`${endpoints.ALL_SOA}/${patientId}`)
    return data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const downloadSoa = async ({
  accountNo,
  accountType,
}: {
  accountNo: string
  accountType: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.post(
      `${endpoints.DOWNLOAD_SOA}${accountType.toLocaleLowerCase()}/pdf`,
      { accountNo, mode: constants.MODE },
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )
    return null
  }
}
