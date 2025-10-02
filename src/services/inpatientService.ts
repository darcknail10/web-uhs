/*
 * Created Date: June 19th 2025, 9:02:47 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 2:46:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import axios, { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

export const getInpatientList =
  async (): Promise<GetInpatientListResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.INPATIENTS)
      return data
    } catch (error: unknown) {
      console.error(
        'Get Inpatient List error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: [],
        message: 'Data unsuccessfully retreived',
        is_ok: false,
      }
    }
  }

export const getInpatientPatientDetails = async (
  admissionNo: string,
): Promise<InpatientPatientDetailsResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_DETAILS, {
      admission_no: admissionNo,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Patient Details error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message: 'Patient data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getProgressNotesForApprovalCount = async (
  admissionNo: string,
): Promise<GetProgressNotesForApprovalResponseType> => {
  try {
    const { data } = await api.post(
      ENDPOINT.INPATIENT_PROGRESS_NOTES_FOR_APPROVAL_COUNT,
      {
        admission_no: admissionNo,
      },
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Get Progress Notes for Approval count error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: { total_count: 0 },
      message:
        'Progress Notes for Approval count data unsuccessfully retreived',
      is_ok: false,
      total_records: 0,
    }
  }
}

export const getInpatientPatientDiagnosisDetails = async (
  admissionNo: string,
): Promise<GetDiagnosisResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_DIAGNOSIS_DETAILS, {
      admission_no: admissionNo,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Patient Diagnosis Details error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message: 'Patient Diagnosis data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInpatientPatientProgressNotes = async (
  admissionNo: string,
): Promise<GetInPatientProgressNotesResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_DIAGNOSIS_DETAILS, {
      admission_no: admissionNo,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Patient Progress Notes error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Patient Progress Notes data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInpatientProgressNotePerDay = async (
  params: ProgressNotesPerDayRequestType,
): Promise<GetProgressNotesPerDayResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_PROGRESS_NOTES_PER_DAY, {
      ...params,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Patient Progress Notes Per Day error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Patient Progress Notes Per Day data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInpatientProgressNotePerDaySummary = async (
  params: ProgressNotesPerDayRequestType,
): Promise<GetProgressNotesPerDaySummaryResponseType> => {
  try {
    const { data } = await api.post(
      ENDPOINT.INPATIENT_PROGRESS_NOTES_PER_DAY_SUMMARY,
      {
        ...params,
      },
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Get Patient Progress Notes Per Day Summary error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message:
        'Patient Progress Notes Per Day Summary data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInPatientCoDoctors = async (
  admissionNo: string,
): Promise<GetInPatientCoDoctorsResponseType> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_CODOCTORS, {
      admission_no: admissionNo,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Patient Co-Doctors error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message: 'Patient Co-Doctors data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInPatientProgressNotesPerAdmission = async (
  admissionNo: string,
): Promise<GetProgressNotesPerAdmissionResponse> => {
  try {
    const { data } = await api.post(ENDPOINT.INPATIENT_PROGRESS_NOTES, {
      admission_no: admissionNo,
    })
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Progress Notes Per Admission error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message:
        'Inpatient Progress Notes Per Admission data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInPatientHistoricalDischargeInstructions = async (
  patientNo: string,
): Promise<GetInPatientHistoricalDischargeInstructionResponseType> => {
  try {
    const { data } = await api.post(
      ENDPOINT.INPATIENT_HISTORICAL_INSTRUCTIONS,
      {
        patient_no: patientNo,
      },
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Historical Discharge Instruction error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message:
        'Patient Historical Discharge Instructions data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInPatientDischargeInstructionRetrieveForApproval = async (
  accountNo: string,
): Promise<GetInPatientDischargeInstructionRetrieveForApprovalResponseType> => {
  try {
    const response = await api.get(
      `${ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_RETRIEVE_FOR_APPROVAL}/${accountNo}`,
    )
    return {
      data: response.data.data,
      message:
        'Patient Discharge Instructions For Approval successfully retreived',
      isOK: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Discharge Instruction For Approval error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: {
        account_no: '',
        name: '',
        age: 0,
        sex: '',
        birthdate: '',
        patient_no: '',
        room_no: '',
        attending_physician: '',
        diagnosis: '',
        date_admitted: '',
        date_discharged: '',
        care_required: '',
        ff_up_visit_dr1: null,
        ff_up_visit_dr2: null,
        ff_up_visit_date1: null,
        ff_up_visit_date2: null,
        lab_ff_up1: null,
        lab_ff_up2: null,
        lab_ff_up_date1: null,
        lab_ff_up_date2: null,
        proc_ff_up1: null,
        proc_ff_up2: null,
        proc_ff_up_date1: null,
        proc_ff_up_date2: null,
        prepared_by: '',
        instructions_given_by: null,
        received: null,
        station: '',
        user_created: '',
        date_created: '',
        user_updated: null,
        date_updated: null,
        printed: 0,
        user_printed: null,
        date_printed: null,
        ap_dr_code: null,
        resi_dr_code: null,
        care_diet: null,
        care_activity: null,
        care_others: null,
        ds_status: null,
      },
      message:
        'Patient Discharge Instructions For Approval unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInpatientDischargeInstructionsRetrieve = async (
  accountNo: string,
): Promise<GetInPatientDischargeInstructionsRetrieveResponseType> => {
  try {
    const { data } = await api.post(
      ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_RETRIVE,
      {
        account_no: accountNo,
      },
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Discharge Instruction Retrive error:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: [],
      message:
        'Patient Discharge Instructions Retrieve data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const getInPatientDischargeInstructionPDFFile = async (
  mode: string,
  accountNo: string,
  patientNo: string,
): Promise<DischargeInstructionPdfFileResponseType> => {
  try {
    const response = await api.get(
      `${constants.API_RECORDS_URL}${ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_PDF}`,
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
      message: 'Patient Discharge Instructions PDF data successfully retreived',
      isOK: true,
    }
  } catch (error: unknown) {
    console.error(
      'Get Inpatient Discharge Instruction PDF File:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: null,
      message:
        'Patient Discharge Instructions PDF data unsuccessfully retreived',
      isOK: false,
    }
  }
}

export const approveRevokeDischargeInstruction = async (
  accountNo: string,
  approvedByCode: string,
  approvedByName: string,
  isApproved: boolean,
): Promise<DischargeInstructionApprovedRevokedResponseType> => {
  try {
    const response = await api.put(
      ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_APPROVE_REVOKE,
      {
        account_no: accountNo,
        ds_approve_by: approvedByCode,
        ds_approve_by_name: approvedByName,
        is_approve: isApproved,
      },
    )
    const { data, message, is_ok } = response.data
    return {
      data,
      message,
      is_ok,
    }
  } catch (error: unknown) {
    console.error(
      'Approval of Inpatient Discharge:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: {
        patient_no: '',
        account_no: '',
        name: '',
        room_no: '',
        date_admitted: '',
        ap_dr_code: '',
        ds_approve_by: '',
        ds_approve_name: '',
        ds_approve_date: '',
        resi_dr_code: null,
        resi_ds_approved_by: null,
        resi_ds_approve_name: null,
        resi_ds_approve_date: null,
        ds_status: '',
      },
      message: 'Approval of Inpatient Discharge unsuccessful',
      is_ok: false,
    }
  }
}

export const returnDischargeInstructionForRevision = async (
  transType: string,
  accountNo: string,
  message: string,
  drCode: string,
  resiCode: string,
): Promise<DischargeInstructionReturnRevisionResponseType> => {
  try {
    const { data, status } = await api.post(
      ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_RETURN,
      {
        trans_type: transType,
        account_no: accountNo,
        msg: message,
        dr_code: drCode,
        resi_code: resiCode,
      },
    )
    return {
      status,
      message: data.message,
    }
  } catch (error: unknown) {
    console.error(
      'Approval of Inpatient Discharge:',
      error instanceof Error ? error.message : error,
    )
    if (axios.isAxiosError(error) && error.response) {
      return {
        status: error.response.status,
        message:
          error.response.data?.message ||
          'Return Revision of Discharge Instruction unsuccessful',
      }
    }

    return {
      status: 500,
      message: 'An unexpected error occurred',
    }
  }
}

export const fetchRevisionNotesHistory = async (
  transType: string,
  accountNo: string,
): Promise<DischargeInstructionRevisionHistoryResponseType> => {
  try {
    const { data } = await api.post(
      ENDPOINT.INPATIENT_DISCHARGED_INSTRUCTIONS_REVISION_HISTORY,
      undefined,
      {
        params: {
          transType: transType,
          accountNo: accountNo,
        },
      },
    )
    return data
  } catch (error: unknown) {
    console.error(
      'Fetching of Revision Not History:',
      error instanceof Error ? error.message : error,
    )
    if (axios.isAxiosError(error) && error.response) {
      return {
        data: [],
        message:
          error.response.data?.message ||
          'Return Revision of Discharge Instruction unsuccessful',
      }
    }

    return {
      data: [],
      message: 'An unexpected error occurred',
    }
  }
}

export const getProgressNotesHistory =
  async (): Promise<GetProgressNotesHistoryResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.PROGRESS_NOTES_HISTORY)
      return data
    } catch (error: unknown) {
      console.error(
        'Get Progress Notes History error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: [],
        message: 'Progress Notes History data unsuccessfully retreived',
        is_ok: false,
        total_records: 0,
      }
    }
  }

export const saveProfessionalFee = async (
  payload: SaveProfessionalFeeRequestType,
): Promise<SaveProfessionalFeeResponseType> => {
  const emptyReponse: SaveProfessionalFeeResponseType = {
    is_success: false,
    data: `${GENERIC_ERROR_MESSAGE} while saving professional fee`,
    error_message: 'An unexpected error occurred',
  }

  try {
    const { data } = await api.post(ENDPOINT.ADD_PROFESSIONAL_FEE, payload)
    return { data, is_success: true, error_message: null }
  } catch (error: unknown) {
    console.error(
      'Saving of Professional Fee:',
      error instanceof Error ? error.message : error,
    )
    if (axios.isAxiosError(error) && error.response) {
      return emptyReponse
    }

    return emptyReponse
  }
}

export const updateProfessionalFee = async (
  payload: SaveProfessionalFeeRequestType,
): Promise<SaveProfessionalFeeResponseType> => {
  const emptyReponse: SaveProfessionalFeeResponseType = {
    is_success: false,
    data: `${GENERIC_ERROR_MESSAGE} while updating professional fee`,
    error_message: 'An unexpected error occurred',
  }

  try {
    const { data } = await api.put(ENDPOINT.UPDATE_PROFESSIONAL_FEE, payload)
    return { data, is_success: true, error_message: null }
  } catch (error: unknown) {
    console.error(
      'Updating of Professional Fee:',
      error instanceof Error ? error.message : error,
    )
    if (axios.isAxiosError(error) && error.response) {
      return emptyReponse
    }

    return emptyReponse
  }
}

export const transferToCover = async (
  admission_no: string,
  dr_code: string,
  transfer_flg: string,
): Promise<TransferToCoverApprovedRevokedResponseType> => {
  try {
    const response = await api.put(ENDPOINT.INPATIENT_TRANSFER_TO_COVER, {
      admission_no,
      dr_code,
      transfer_flg,
    })
    const { data, error_message, is_success } = response.data
    return {
      data,
      error_message,
      is_success,
    }
  } catch (error: unknown) {
    console.error(
      'Transfer To Cover:',
      error instanceof Error ? error.message : error,
    )
    return {
      data: '',
      error_message: null,
      is_success: false,
    }
  }
}
