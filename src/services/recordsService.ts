/*
 * Created Date: February 13th 2025, 11:03:25 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 30th 2025, 10:01:24 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'
import {
  checkIdAndNameService,
  groupDepartments,
} from '@/utils/recordsHelperCheck'

type Site = {
  siteId: number
  siteName: string
}

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

const apiRecordsConnector: ApiConnector = new ApiConnector(API_MODE.RECORDS)
const apiRecords: AxiosInstance = apiRecordsConnector.api

export const getRecordsDiagnosticsResultDepartment =
  async (): Promise<GetRecordsDiagnosticsResultDepartmentData | null> => {
    try {
      const { data } = await api.get(endpoints.RESULT_DIAGNOSTICS_DEPARTMENT)
      const { sites, departments } = data.data
      const filters: string[] = sites.map((site: Site) => site.siteName)
      const filterRefId: {
        [key: string]: number
      } = {}
      sites.forEach((site: Site) => {
        filterRefId[site.siteName] = site.siteId
      })

      return {
        filters,
        filterRefId,
        departments: groupDepartments(departments).sort((a, b) =>
          a.description.localeCompare(b.description),
        ),
        sites,
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Diagnostic Departments error: ',
        error?.message ?? 'An error occurred',
      )
      return null
    }
  }

export const getRecordsCardioForMedicalMall = async (): Promise<
  DiagnosticsResult[]
> => {
  try {
    const response = await apiRecords.post(
      endpoints.RESULT_DIAGNOSTICS_CARDIO_MEDMALL_RESULTS,
    )

    return response.data?.data || []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const getRecordsRadioForMedicalMall = async (): Promise<
  DiagnosticsResult[]
> => {
  try {
    const response = await apiRecords.post(
      endpoints.RESULT_DIAGNOSTICS_RADIO_MEDMALL_RESULTS,
    )

    return response.data?.data || []
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const getDiagnosticsResults = async ({
  patientId,
  department,
  departmentId,
}: {
  patientId: string
  department: string | string[]
  departmentId: string | number
}): Promise<DiagnosticsResult[] | null> => {
  try {
    let targetApi = null
    const {
      isCardio,
      isRadio,
      isLaboratory,
      isNeuro,
      isPulmunary,
      isEndoscopy,
      isCytology,
    } = checkIdAndNameService({
      department: department as string,
      departmentId,
    })

    if (isLaboratory()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_LAB_RESULTS}/${patientId}`
    } else if (isCardio()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_CARDIO_RESULTS}/${patientId}`
    } else if (isRadio()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_RADIO_RESULTS}/${patientId}`
    } else if (isNeuro()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_NEUROPHY_RESULTS}/${patientId}`
    } else if (isPulmunary()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_PULMONARY_RESULTS}/${patientId}`
    } else if (isEndoscopy()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_ENDOSCOPY_RESULTS}/${patientId}`
    } else if (isCytology()) {
      targetApi = `${endpoints.RESULT_DIAGNOSTICS_CYTOLOGY_RESULTS}/${patientId}`
    }

    if (!targetApi) {
      console.log('Get Diagnostic Results error: Invalid department')
      return null
    }

    if (isCardio()) {
      const response = await apiRecords.get(targetApi)

      return response?.data?.data
    }

    if (isRadio()) {
      const response = await apiRecords.get(targetApi)

      return response?.data?.data
    }

    const { data } = await apiRecords.get(targetApi)
    return data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Diagnostic Results error: ',
      error?.message ?? 'An error occurred',
    )
    return null
  }
}

export const getAllDischange = async (): Promise<AllDischargeDataType[]> => {
  try {
    const response = await api.post(endpoints.ALL_APPROVED_DISCHARGE)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return response.data.data.map((item: any) => ({
      ...item,
      isOutPatient: true,
    }))
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const getAllMedRecords = async (): Promise<AllMedRecordsDataTypes[]> => {
  try {
    const response = await api.post(endpoints.GET_ALL_MED_RECORDS)

    return response.data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const getAllMedicalAbstract = async (): Promise<
  AllDischargeDataType[]
> => {
  try {
    const response = await api.post(endpoints.ALL_MEDICAL_ABSTRACT)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return response.data.data.map((item: any) => ({
      ...item,
      isOutPatient: true,
    }))
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

type GetMedCertResponseDataType = {
  admission_Date: string
  admission_No: string
}

export const getMedicalCertificateByaccountNo = async ({
  accountNo,
  patientNo,
}: {
  accountNo: string
  patientNo: string
}): Promise<GetMedCertResponseDataType> => {
  try {
    const response = await api.post(endpoints.MEDICAL_CERTIFICATE_BY_ACCOUNT, {
      accountNo,
      patientNo,
    })

    return response.data?.data?.[0]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return {
      admission_Date: '',
      admission_No: '',
    }
  }
}

type ResponseMedicalAbstractDataTpe = {
  abstract_approve_by: string
  abstract_approve_by_name: string
  abstract_approve_date: string
  abstract_status: string
  account_no: string
  ap_dr_code: string
  ctr: string
  date_admitted: string
  date_discharged: string
  name: string
  patient_no: string
  resi_abstract_approve_by_name: string
  resi_abstract_approve_date: string
  resi_abstract_approved_by: string
  resi_dr_code: string
  room_no: string
}

export const getMedicalAbstractByaccountNo = async ({
  accountNo,
  patientNo,
}: {
  accountNo: string
  patientNo: string
}): Promise<ResponseMedicalAbstractDataTpe> => {
  try {
    const response = await api.post(endpoints.MEDICAL_ABSTRACT_BY_ACCOUNT, {
      accountNo,
      patientNo,
    })

    return response.data.data?.[0]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return {
      abstract_approve_by: '',
      abstract_approve_by_name: '',
      abstract_approve_date: '',
      abstract_status: '',
      account_no: '',
      ap_dr_code: '',
      ctr: '',
      date_admitted: '',
      date_discharged: '',
      name: '',
      patient_no: '',
      resi_abstract_approve_by_name: '',
      resi_abstract_approve_date: '',
      resi_abstract_approved_by: '',
      resi_dr_code: '',
      room_no: '',
    }
  }
}

export const getApprovedMedicalInstructionByAccountNo = async ({
  accountNo,
  patientNo,
}: {
  accountNo: string
  patientNo: string
}): Promise<ResponseMedicalAbstractDataTpe> => {
  try {
    const response = await api.post(
      endpoints.GET_MEDICAL_INSTRUCTION_BY_ACCOUNTNO,
      {
        accountNo,
        patientNo,
      },
    )

    return response.data.data?.[0]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )

    return {
      abstract_approve_by: '',
      abstract_approve_by_name: '',
      abstract_approve_date: '',
      abstract_status: '',
      account_no: '',
      ap_dr_code: '',
      ctr: '',
      date_admitted: '',
      date_discharged: '',
      name: '',
      patient_no: '',
      resi_abstract_approve_by_name: '',
      resi_abstract_approve_date: '',
      resi_abstract_approved_by: '',
      resi_dr_code: '',
      room_no: '',
    }
  }
}

export const getMedicalDischargeInstructionByaccountNo = async ({
  accountNo,
  patientNo,
}: {
  accountNo: string
  patientNo: string
}): Promise<void> => {
  try {
    const response = await api.post(endpoints.MEDICAL_DISCHARGE_INSTRUCTION, {
      accountNo,
      patientNo,
    })

    return response.data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )
  }
}

export const getMedCertificatePdf = async ({
  accountNo,
}: {
  accountNo: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.post(
      endpoints.MEDCERT_PDF,
      {
        account_no: accountNo,
        mode: 'P',
        print_header_footer_flg: true,
      },
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return null
  }
}

export const getMedAbstractPdf = async ({
  accountNo,
  ctr,
}: {
  accountNo: string
  ctr: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.post(
      endpoints.MEDABSTRACT_PDF,
      {
        account_no: accountNo,
        mode: 'P',
        ctr,
      },
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return null
  }
}

export const getDischargeInstructionPdf = async ({
  accountNo,
  patientNo,
}: {
  accountNo: string
  patientNo: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.get(
      `${endpoints.DISCHARGE_PDF}?mode=P&accountno=${accountNo}&patientno=${patientNo}`,
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return null
  }
}

export const getDiagnosticPdf = async ({
  path,
}: {
  path: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.get(path, {
      responseType: 'blob',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error -> ', error)
    return null
  }
}

export const getCardiologyResult = async ({
  requestNo,
  patientNo,
  section,
  examType,
  examCode,
  examNo,
  testId,
  site,
  isCPACS,
}: {
  requestNo: string
  patientNo: string
  section: string
  examType: string
  examCode: string
  examNo: string
  testId: string
  site: string
  deptCode: string
  isCPACS: boolean
}): Promise<Blob | null> => {
  try {
    const apiUrl = isCPACS
      ? endpoints.CARDIOLOGY_RESULT_PDF_CPACS
      : endpoints.CARDIOLOGY_RESULT_PDF
    const response = await apiRecords.post(
      apiUrl,
      {
        RequestNo: requestNo,
        PatientNo: patientNo,
        Section: section,
        ExamType: examType,
        ExamCode: examCode,
        ExamNo: examNo,
        TestId: testId,
        Site: site,
      },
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
    console.error('Error -> ', error)
    return null
  }
}

export const getChemTabularPdf = async ({
  requestNo,
  patientNo,
  accountNo,
  site,
}: {
  patientNo: string
  requestNo: string
  accountNo: string
  site: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.post(
      endpoints.CHEM_TABULAR_PDF,
      {
        requestno: requestNo,
        patientno: patientNo,
        accountno: accountNo,
        site,
      },
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return null
  }
}

export const getNewMedicalMallRadiologyPdf = async ({
  requestNo,
  patientNo,
  section,
  examType,
  examCode,
  testId,
  site,
  examNo,
}: {
  requestNo: string
  patientNo: string
  section: string
  examType: string
  examCode: string
  testId: string
  site: string
  examNo: string
}): Promise<Blob | null> => {
  try {
    const response = await apiRecords.post(
      endpoints.RADIOLOGY_RESULTS_PDF_NEW_MEDMALL,
      {
        RequestNo: requestNo,
        PatientNo: patientNo,
        Section: section,
        ExamType: examType,
        ExamCode: examCode,
        ExamNo: examNo,
        TestId: testId,
        Site: site,
      },
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return null
  }
}

export const getAllHistoricalAccountNumbers = async (
  site: string,
): Promise<GetAccountNumbersDataResponseType[]> => {
  const emptyResponse: GetAccountNumbersDataResponseType[] = []

  try {
    const response = await api.post(
      `${endpoints.ALL_HISTORIAL_ACCT_NUMBERS}/${site}`,
    )

    if (response.status >= 200 && response.status < 300 && response.data) {
      return response.data.data
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Historical Account Numbers failed : ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return emptyResponse
  }
}

export const getMedicalRecordsList = async ({
  filters,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetMedicalRecordsResponseType> => {
  try {
    const { data } = await api.post(endpoints.MEDICAL_RECORDS_LIST, {
      filters,
      sortings: [
        {
          fieldName: 'createdAt',
          direction: 'desc',
        },
      ],
      pagination,
    })

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Records Requests error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return {
      data: [],
      totalRecords: 0,
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    }
  }
}

export const getMedicalRecordRequestDetails = async (
  requestId: string,
): Promise<GetMedicalRecordDetailsResponseType> => {
  try {
    const { data: responseData } = await api.get(
      `${endpoints.MEDICAL_RECORDS_REQUEST_DETAILS}/${requestId}`,
    )
    const { hasData, data } = responseData

    return { hasData, data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Medical Records Request error:',
      error?.message ?? 'An error occured',
    )
    return { hasData: false, data: null }
  }
}

export const getMedicalRecordsFilterOptions =
  async (): Promise<AdminMedRecordsFiltersResponseType> => {
    const emptyResponseData: AdminMedRecordsFiltersResponseType = {
      data: null,
      isSuccess: false,
      errorMessage: null,
    }
    try {
      const { data, status } = await api.get(endpoints.MEDICAL_RECORDS_FILTERS)

      if (status === HttpStatusCode.Ok) {
        return data
      }

      return { ...emptyResponseData }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Medical Records filte options error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )

      return { ...emptyResponseData }
    }
  }

export const getAllMedicalRecordsType = async (): Promise<
  MedicalRecordsType[]
> => {
  try {
    const { data } = await api.get(endpoints.MEDICAL_RECORDS_TYPE)
    return data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Medical Records error: ',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const createMedicalRecordsRequest = async (
  payload: CreateMedicalRecordsRequestType,
): Promise<CreateMedicalRecordsResponseType> => {
  const emptyResponse: CreateMedicalRecordsResponseType = {
    serviceRequestId: 0,
    isSuccess: false,
    message: GENERIC_ERROR_MESSAGE,
  }
  try {
    const { data, status } = await api.post(
      `${endpoints.MEDICAL_RECORDS_REQUEST_SUBMIT}`,
      payload,
    )

    if (status === HttpStatusCode.Ok) {
      const serviceRequestId = data?.data?.[0]?.serviceRequestId ?? null

      return {
        serviceRequestId,
        isSuccess: true,
        message: 'Medical Records Request successful',
      }
    } else {
      return { ...emptyResponse }
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Create Medical Records Request error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return { ...emptyResponse }
  }
}

export const getMedicalRecordOrderDetail = async (
  requestId: string,
): Promise<AdminMedRecordDetailResponseType> => {
  const emptyMedicalRecordOrderInfo: AdminMedRecordDetailResponseType = {
    isSuccess: false,
    errorMessage: GENERIC_ERROR_MESSAGE,
    data: {
      requestId: 0,
      requestNo: '',
      notes: '',
      orderDetailsList: [],
    },
  }

  try {
    const { data } = await api.get(
      `${endpoints.MEDICAL_RECORDS_ORDER_DETAIL}/${requestId}`,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      ...emptyMedicalRecordOrderInfo,
    }
  }
}

export const updateMedicalRecordOrderDetail = async (
  payload: AdminMedRecordsUpdateDetailRequestType,
): Promise<AdminUpdateMedRecordsResponseType> => {
  const emptyMedicalRecordOrderInfo: AdminUpdateMedRecordsResponseType = {
    isSuccess: false,
    errorMessage: GENERIC_ERROR_MESSAGE,
    data: null,
  }

  try {
    const { data } = await api.put(
      endpoints.MEDICAL_RECORDS_UPDATE_DETAILS,
      payload,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Updated Medical Record Request Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      ...emptyMedicalRecordOrderInfo,
    }
  }
}

export const uploadMedicalRecordAttachment = async ({
  requestId,
  accountNo,
  orderId,
  files,
}: UploadMedicalRecordRequestType): Promise<UploadMedicalRecordResponseType> => {
  const emptyResponse: UploadMedicalRecordResponseType = {
    errorMessage: GENERIC_ERROR_MESSAGE,
    isSuccess: false,
  }

  const formData = new FormData()

  formData.append('RequestId', requestId)
  formData.append('AccountNo', accountNo)
  formData.append('OrderID', orderId.toString())
  files.forEach(file => {
    formData.append('Files', file.file)
  })

  try {
    const response = await api.post(
      endpoints.MEDICAL_RECORDS_UPLOAD_ATTACHMENT_SINGLE,
      formData,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    return response.data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Upload Medical Record Attachment error: ',
      error?.message ?? 'An error occurred',
    )
    return emptyResponse
  }
}

export const deleteMedicalRecordAttachment = async (
  id: number,
  name: string,
): Promise<DeleteMedicalRecordResponseType> => {
  const emptyResponse: DeleteMedicalRecordResponseType = {
    errorMessage: GENERIC_ERROR_MESSAGE,
    isSuccess: false,
  }

  try {
    const response = await api.delete(endpoints.MEDICAL_RECORDS_UPLOAD_DELETE, {
      data: { id, name },
      headers: {
        'Content-Type': 'application/json',
      },
    })

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Upload Medical Record Attachment error: ',
      error?.message ?? 'An error occurred',
    )
    return emptyResponse
  }
}

export const getAllCompletedMedicalRecords = async ({
  patientId,
}: GetAllCompletedMedRecordRequestType) => {
  try {
    const { data } = await api.get(
      `${endpoints.MEDICAL_RECORDS_ALL_COMPLETED_RECORDS}/${patientId}`,
    )
    return data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get All Completed Medical records error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return null
  }
}

export const getAllCompletedMedicalRecordsByAccount = async ({
  accountNo,
}: GetAllCompletedMedRecordByAccountRequestType): Promise<GetAllCompletedMedRecordByAccountResponseType> => {
  const emptyResponse: GetAllCompletedMedRecordByAccountResponseType = {
    data: null,
    message: GENERIC_ERROR_MESSAGE,
    isOK: false,
  }

  try {
    const { data } = await api.get(
      `${endpoints.MEDICAL_RECORDS_ALL_COMPLETED_RECORDS_BY_ACCOUNT}/${accountNo}`,
    )
    return data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get All Completed Medical records by account error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return emptyResponse
  }
}

export const getCompletedRecordsPdf = async (filePath: string) => {
  try {
    const result = await api.get(
      `${endpoints.MEDICAL_RECORDS_COMPLETED_ORDERS_PDF}/`,
      {
        params: {
          blobname: filePath,
        },
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/pdf',
        },
      },
    )

    return result.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get completed records PDF error: ',
      error?.message ?? 'An error occurred',
    )
    return null
  }
}
