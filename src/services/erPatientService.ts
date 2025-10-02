/*
 * Created Date: July 7th 2025, 3:31:03 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 9th 2025, 12:01:13 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

export const getERPatientsList =
  async (): Promise<GetERPatientListResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.ER_PATIENT)
      return data
    } catch (error: unknown) {
      console.error(
        'Get ER Patients List error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: null,
        message: 'Get ER Patients List data unsuccessfully retreived',
        is_ok: false,
        total_records: 0,
      }
    }
  }

export const getERPatientInformation = async (
  admissionNo: string,
): Promise<GetERPatientInformationResponseType> => {
  try {
    const { data } = await api.get(
      `${ENDPOINT.ER_PATIENT_DETAILS}/${admissionNo}`,
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Get ER Patients Information error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message: 'Get ER Patients Information data unsuccessfully retreived',
      is_ok: false,
      total_records: 0,
    }
  }
}
