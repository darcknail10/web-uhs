/*
 * Created Date: June 18th 2025, 9:27:38 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 14th 2025, 12:08:07 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { endpoints } from '@/lib/constants'
import { constants } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

const dokiApiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const dokiApi: AxiosInstance = dokiApiConnector.api

export const getDashboardInfo =
  async (): Promise<GetdokiDashboardInfoResponseType> => {
    const emptyResponse: GetdokiDashboardInfoResponseType = {
      data: null,
      isOK: false,
    }

    try {
      const response = await api.get(ENDPOINT.DOKI_DASHBOARD_INFO)
      const { data, is_ok } = response.data

      if (is_ok) {
        return {
          data,
          isOK: is_ok,
        }
      }

      return emptyResponse
    } catch (error: unknown) {
      console.error(
        'Get Doctor Dashboard Info error:',
        error instanceof Error ? error.message : error,
      )

      return emptyResponse
    }
  }

export const getCaseRates = async ({ payload }: CaseRatesDataType) => {
  try {
    const { data } = await api.post(endpoints.CASE_RATES, payload)
    return data
  } catch (error) {
    console.error(
      'Get Case Rates error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
    }
  }
}

// Medical Abstract
export const getMedicalAbstractList =
  async (): Promise<GetMedicalAbstractListResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.MEDICAL_ABSTRACT)
      return data
    } catch (error: unknown) {
      console.error(
        'Get Medical Abstract List error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: [],
        message: 'Get Medical Abstract List unsuccessfully',
        is_ok: false,
        total_records: 0,
      }
    }
  }

export const viewMedicalAbstractPDF = async (
  account_no: string,
  mode: string,
  ctr: string,
): Promise<ViewMedicalAbstractPDFResponseType> => {
  try {
    const response = await api.post(
      `${constants.API_RECORDS_URL}${endpoints.MEDABSTRACT_PDF}`,
      {
        account_no,
        mode,
        ctr,
      },
      {
        responseType: 'blob',
      },
    )
    return {
      data: response.data,
      message: 'Medical Abstract PDF data successfully retrieved.',
      isOK: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Medical Abstract PDF File error',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message: 'Medical Abstract PDF data unsuccessfully retrieved.',
      isOK: false,
    }
  }
}

export const medicalAbstractStatus = async ({
  account_no,
  abstract_approve_by,
  abstract_approve_by_name,
  doki_signature,
  is_approve,
  abstract_status,
  ap_dr_code,
}: MedicalAbstractType): Promise<MedicalAbstractResponseType> => {
  try {
    await dokiApi.post(ENDPOINT.MEDICAL_ABSTRACT_APRV_RVK, {
      account_no,
      abstract_approve_by,
      abstract_approve_by_name,
      doki_signature,
      is_approve,
      abstract_status,
      ap_dr_code,
    })
    return {
      data: true,
      message: 'Medical Abstract approved successfully.',
      is_ok: true,
    }
  } catch (error: unknown) {
    console.error(
      'Progress Notes error: ',
      error instanceof Error ? error.message : error,
    )
    return {
      data: false,
      message: 'Medical Abstract disapproved successfully.',
      is_ok: false,
    }
  }
}

export const getRetrieveRevisionRemarksList = async (
  admission_no: string,
): Promise<MedicalAbstractListResponseType> => {
  try {
    const { data } = await dokiApi.post(
      ENDPOINT.MEDICAL_ABSTRACT_REVISION_REMARK_LIST,
      {
        admission_no,
      },
    )
    return { ...data }
  } catch (error: unknown) {
    console.error(
      'Retrieve Revision Remarks List error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Get Medical Abstract List unsuccessfully',
      is_ok: false,
      total_records: 0,
    }
  }
}

export const returnMedicalAbstractForRevision = async (
  trans_no: number | string,
  trans_type: string,
  account_no: string,
  msg: string,
  dr_code: string,
  read_flg: string | null,
  date_created: string | null,
  resi_code: string,
): Promise<MedicalAbstractReturnRevisionResponseType> => {
  try {
    const { data } = await dokiApi.post(
      ENDPOINT.MEDICAL_ABSTRACT_ADD_REVISION_REMARKS,
      {
        trans_no,
        trans_type,
        account_no,
        msg,
        dr_code,
        read_flg,
        date_created,
        resi_code,
      },
    )
    return {
      data,
      is_success: true,
      error_message: null,
    }
  } catch (error: unknown) {
    console.error(
      'Medical Abstract error:',
      error instanceof Error ? error.message : error,
    )
    return {
      is_success: false,
      error_message: 'Medical Abstract was unsuccessful.',
      data: 'Medical Abstract was unsuccessful.',
    }
  }
}

export const getHelpList = async (): Promise<GetHelpListResponseType> => {
  try {
    const { data } = await dokiApi.get(ENDPOINT.DOKI_HELP)
    return {
      data: data.data,
      message: 'Get Help List successfully',
      is_ok: true,
      total_records: data.data.length,
    }
  } catch (error: unknown) {
    console.error(
      'Get Help List error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Get Help List unsuccessfully',
      is_ok: false,
      total_records: 0,
    }
  }
}
