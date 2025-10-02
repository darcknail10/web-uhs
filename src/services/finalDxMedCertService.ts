/*
 * Created Date: July 11th 2025, 9:42:32 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 17th 2025, 4:44:25 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

export const getFinalDxMedCertList =
  async (): Promise<GetFinalDxMedCertListResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.FINAL_DX_MED_CERT_LIST)
      return data
    } catch (error: unknown) {
      console.error(
        'Get Final Dx | Med Cert List error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: [],
        message: 'Get Final Dx | Med Cert List data unsuccessful',
        is_ok: false,
        total_records: 0,
      }
    }
  }

export const returnMedicalCertificateForRevision = async (
  dischargeNo: string,
  revisonRemarks: string,
): Promise<MedicalCertificateReturnRevisionResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.MEDICAL_CERTIFICATE_RETURN, {
      discharge_no: dischargeNo,
      revision_dx_remarks: revisonRemarks,
    })
    return {
      data,
      is_success: true,
      error_message: null,
    }
  } catch (error: unknown) {
    console.error(
      'Discharge diagnosis cancellation error:',
      error instanceof Error ? error.message : error,
    )
    return {
      is_success: false,
      error_message: 'Discharge diagnosis cancellation was unsuccessful.',
      data: 'Discharge diagnosis cancellation was unsuccessful.',
    }
  }
}

export const viewApprovedMedicalCertificatePDFFile = async (
  mode: string,
  accountNo: string,
  printHeaderFooterFlg: boolean,
): Promise<ViewMedicalCertificatePdfFileResponseType> => {
  try {
    const response = await api.post(
      `${constants.API_RECORDS_URL}${ENDPOINT.MEDICAL_CERTIFICATE_PDF}`,
      {
        mode,
        account_no: accountNo,
        print_header_footer_flg: printHeaderFooterFlg,
      },
      {
        responseType: 'blob',
      },
    )
    return {
      data: response.data,
      message: 'Medical Certificate PDF data successfully retrieved.',
      isOK: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Medical Certificate PDF File error',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message: 'Medical Certificate PDF data unsuccessfully retrieved.',
      isOK: false,
    }
  }
}

export const getDoctorSavedSignature =
  async (): Promise<GetDoctorSavedSignatureResponseType> => {
    try {
      const response = await api.get(ENDPOINT.DOCTOR_SAVED_SIGNATURE)
      return {
        signature: response.data.data.signature,
        message: 'Doctor Saved Signature data successfully retrieved.',
        is_ok: true,
      }
    } catch (error: unknown) {
      console.error(
        'Get Doctor Saved Signature error',
        error instanceof Error ? error.message : error,
      )
      return {
        signature: '',
        message: 'Doctor Saved Signature data unsuccessfully retrieved.',
        is_ok: false,
      }
    }
  }

export const updateDoctorSignature = async (
  accountNo: string,
  dischargeNo: string,
  dataUrl: string,
): Promise<UpdateDoctorSignatureResponseType> => {
  try {
    await api.post(ENDPOINT.DOCTOR_UPDATE_SIGNATURE, {
      account_no: accountNo,
      discharge_no: dischargeNo,
      medcert_signature: dataUrl,
    })
    return {
      message: 'Medical Certificate PDF data successfully retrieved.',
      is_ok: true,
    }
  } catch (error: unknown) {
    console.error(
      'Update Doctor Signature error',
      error instanceof Error ? error.message : error,
    )
    return {
      message: 'Medical Certificate PDF data unsuccessfully retrieved.',
      is_ok: false,
    }
  }
}
