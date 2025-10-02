/*
 * Created Date: July 18th 2025, 4:29:21 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 21st 2025, 1:38:10 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

export const getDischargeInstructionsList = async (
  drCode: string,
): Promise<GetDischargeInstructionsListResponseType> => {
  try {
    const response = await api.post(
      `${ENDPOINT.DISCHARGE_INSTRUCTIONS_LIST}?drCode=${drCode}`,
    )
    return {
      data: response.data.data,
      message: 'Get Discharge Instructions List data successful',
      is_ok: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Discharge Instructions List error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Get Discharge Instructions List data unsuccessful',
      is_ok: false,
    }
  }
}

export const getHistoricalDischargeInstructionsList = async (
  drCode: string,
): Promise<GetHistoricalDischargeInstructionsListResponseType> => {
  try {
    const response = await api.get(
      `${ENDPOINT.DISCHARGE_INSTRUCTIONS_HISTORICAL_LIST}/${drCode}`,
    )
    return {
      data: response.data.data,
      message: 'Get Historical Discharge Instructions List data successful',
      is_ok: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Historical Discharge Instructions List data unsuccessful',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Get Historical Discharge Instructions List data unsuccessful',
      is_ok: false,
    }
  }
}

export const getHistoricalDischargeInstructionPDFFile = async (
  mode: string,
  accountNo: string,
  patientNo: string,
): Promise<HistoricalDischargeInstructionPdfFileResponseType> => {
  try {
    const response = await api.get(
      `${constants.API_RECORDS_URL}${ENDPOINT.DISCHARGE_INSTRUCTIONS_VIEW_PDF}`,
      {
        params: {
          mode,
          accountno: accountNo,
          patientno: patientNo,
        },
        responseType: 'blob',
      },
    )
    return {
      data: response.data,
      message:
        'Historical Discharge Instructions PDF data successfully retreived',
      isOK: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Historical Discharge Instruction PDF File:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message:
        'Historical Discharge Instructions PDF data unsuccessfully retreived',
      isOK: false,
    }
  }
}
