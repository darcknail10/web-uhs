/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: March 10th 2025, 12:03:24 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: June 25th 2025, 1:57:28 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */
import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import { formatAppointmentTimeSlot, formatDxOrders } from '@/lib/utils'
import ApiConnector from '@/utils/ApiConnector'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ADD_PROCEEDURE_TO_BAG_MESSAGES,
  DATETIME_FORMAT,
  GENERIC_ERROR_MESSAGE,
  postCheckoutMessages,
  updateProductMessages,
  YES,
} from '@/utils/fixtures'
import { getIdFromUrl } from '@/utils/stringHelper'

type GroupByKey = 'departmentId' | 'siteId'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getCxiDiagnosticOrdersList = async ({
  filters,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetAdminDxOrderResponseType> => {
  try {
    const { data } = await api.post(endpoints.DIAGNOSTIC_ORDERS_LIST, {
      filters,
      sortings: [{ fieldName: 'createdAt', direction: 'desc' }],
      pagination,
    })

    return { ...data }
  } catch (error: any) {
    console.error(
      'Get Diagnostic Procedure Orders error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return {
      message: error?.message ?? GENERIC_ERROR_MESSAGE,
      isOK: false,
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

export const getCxiDiagnosticOrderDetails = async (
  requestId: string,
): Promise<GetAdminDxOrderDetailResponseType> => {
  const emptyDiagnosticOrderInfo: GetAdminDxOrderDetailResponseType = {
    isSuccess: false,
    errorMessage: null,
    data: null,
  }

  try {
    const { data } = await api.get(
      `${endpoints.DIAGNOSTIC_ORDERS_DETAIL}/${requestId}`,
    )

    return { ...data }
  } catch (error: any) {
    console.error(
      'Get Diagnostic Order Detail error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return { ...emptyDiagnosticOrderInfo }
  }
}

export const getCxiDiagnosticChargeSlips = async (
  requestId: number,
): Promise<GetAdminDxOrderChargeSlipResponseType> => {
  const emptyDiagnosticChargeSlip: GetAdminDxOrderChargeSlipResponseType = {
    isOk: false,
    errorMessage: null,
    data: null,
  }

  try {
    const { data } = await api.get(
      `${endpoints.DIAGNOSTIC_CHARGE_SLIP}/${requestId}`,
    )

    return data
  } catch (error: any) {
    console.error(
      'Get Diagnostic Charge Slips error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return { ...emptyDiagnosticChargeSlip }
  }
}

export const getCxiDiagnosticChargeSlipImage = async (
  requestId: number,
  deparmentSiteId: number,
): Promise<Blob | null> => {
  try {
    const response = await api.get(
      `${endpoints.DIAGNOSTIC_CHARGE_SLIP}/${requestId}/${deparmentSiteId}`,
      {
        responseType: 'blob',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    return response.data
  } catch (error: any) {
    console.error(
      'Get Diagnostic Charge Slip Image error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )
    return null
  }
}

export const getDiagnosticsOrderDetails = async (
  requestId: string,
): Promise<GetDiagnosticOrderResponseType> => {
  try {
    const { data: responseData } = await api.get(
      `${endpoints.GET_DIAGNOSTIC_ORDERS}/${requestId}`,
    )

    const { hasData, data } = responseData
    return { hasData, data }
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )
    return { hasData: false, data: null }
  }
}
export const getDiagnosticsOrderDetailsByReferenceId = async (
  referenceId: string,
): Promise<GetDiagnosticRequestOrderResponseType> => {
  const emptyDiagnosticData: DiagnosticMultpleOrderType = {
    withAppointment: {
      clinicLocation: {} as ClinicLocationType,
      data: {} as DiagnosticOrderDataType,
    },
    walkIn: {
      clinicLocation: {} as ClinicLocationType,
      requestingDoctor: '',
      appointmentDate: '',
      appointmentTimeSlot: {} as AppointmentTimeSlotType,
      requestedDiagnostics: [],
      approvedDiagnostics: [],
      amountToPay: 0,
      paymentMethod: '',
      requestNumber: '',
      transactionDate: '',
      status: '',
      notes: '',
    },
  }

  try {
    const response = await api.get<GetDiagnosticRequestOrderResponseType>(
      `${endpoints.DIAGNOSTIC_REFERENCE_DETAILS_V2}/${referenceId}`,
    )

    return response.data ?? { data: emptyDiagnosticData, hasData: false }
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )

    return {
      data: emptyDiagnosticData,
      hasData: false,
    }
  }
}

export const getDiagnosticsOrderDetailsNew = async (
  referenceId: string,
): Promise<GetDiagnosticOrderNewResponseType> => {
  try {
    const { data: responseData } = await api.get(
      `${endpoints.GET_DIAGNOSTIC_ORDERS_NEW}/${referenceId}`,
    )

    const { hasData, data } = responseData
    return { hasData, data }
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )
    return { hasData: false, data: null }
  }
}

export const getDiagnosticDepartments = async ({
  pxiTypeid,
  isPxiOnline,
  isCxiOnline,
  isCxiBooking,
  isAppointment,
  siteId = undefined,
}: RequestDiagnosticDepartmentsDataType): Promise<ResponseDiagnosticDepartmentsDataType> => {
  const defaultReturnData = { departments: [], sites: [], isServerError: true }

  try {
    const { data } = await api.get(endpoints.DIAGNOSTIC_DEPARTMENTS, {
      params: {
        pxiTypeid,
        isPxiOnline,
        ...(isCxiOnline && { isCxiOnline }),
        ...(isCxiBooking && { isCxiBooking }),
        isAppointment,
      },
    })

    if (!data?.hasData) {
      return defaultReturnData
    }

    const groupBy: GroupByKey = siteId === undefined ? 'departmentId' : 'siteId'

    const merged = data.data?.departments.reduce(
      (accu: any, item: DiagnosticDepartmentsDataType) => {
        const groupKey: number = item[groupBy]
        const existing: DiagnosticDepartmentsDataType = accu[groupKey]

        if (groupBy === 'departmentId') {
          const siteIds: number[] = existing?.siteIds?.length
            ? [...new Set([...existing.siteIds, item.siteId])]
            : [item.siteId]
          accu[groupKey] = existing
            ? { ...existing, siteIds }
            : { ...item, siteIds }
        } else {
          const departments: DiagnosticDepartmentsDataType[] = existing
            ?.departments?.length
            ? [...existing.departments, item]
            : [item]
          accu[groupKey] = existing
            ? { ...existing, departments }
            : { siteId: item.siteId, departments }
        }

        return accu
      },
      {},
    )

    return {
      ...data.data,
      departments:
        siteId === undefined
          ? Object.values(merged)
          : Object.values(merged).flatMap(
              (group: any) => group.departments || [],
            ),
    }
  } catch (error: any) {
    console.error(
      'Get Diagnostic Order Detail error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return defaultReturnData
  }
}

export const getDiagnosticDepartmentServices = async (
  queries: DiagnosticServiceDataType,
): Promise<ResponseDiagnosticDepartmentServiceDataType> => {
  const {
    siteId,
    departmentId,
    departmentSiteId,
    search,
    pxiTypeId,
    isAppointment,
    pageNumber,
    pageSize,
    isCxiOnline = false,
    IsCxiBooking = false,
  } = queries
  const filters = [
    ...(search
      ? [{ fieldName: 'Description', operator: 'contains', value: search }]
      : []),
    ...(pxiTypeId
      ? [{ fieldName: 'PxiTypeId', operator: 'eq', value: Number(pxiTypeId) }]
      : []),
    ...(isAppointment
      ? [
          {
            fieldName: 'IsAppointment',
            operator: 'eq',
            value: Number(isAppointment),
          },
        ]
      : []),
    ...[
      !isCxiOnline &&
        !IsCxiBooking && {
          fieldName: 'isPrescription',
          operator: 'eq',
          value: YES,
        },
    ],
    ...[
      !isCxiOnline &&
        !IsCxiBooking && {
          fieldName: 'IsPxiOnline',
          operator: 'eq',
          value: YES,
        },
    ],
    ...[
      isCxiOnline && {
        fieldName: 'IsCxiOnline',
        operator: 'eq',
        value: isCxiOnline,
      },
    ],
    ...[
      IsCxiBooking && {
        fieldName: 'IsCxiBooking',
        operator: 'eq',
        value: IsCxiBooking,
      },
    ],
    ...(Boolean(siteId)
      ? [{ fieldName: 'site_id', operator: 'eq', value: Number(siteId) }]
      : []),
    ...(Boolean(departmentId)
      ? [{ fieldName: 'dept_id', operator: 'eq', value: Number(departmentId) }]
      : []),
    ...(Boolean(departmentSiteId)
      ? [
          {
            fieldName: 'DepartmentSiteId',
            operator: 'eq',
            value: Number(departmentSiteId),
          },
        ]
      : []),
  ].filter(Boolean) as FiltersDiagnosticsDataType[]

  const params = { filters: filters, pagination: { pageNumber, pageSize } }

  try {
    const { data } = await api.post(endpoints.DEPARTMENT_SERVICES, params)
    return data?.data?.services
  } catch (error: any) {
    console.error(
      'Get Diagnostic Order Detail error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return {
      data: [],
      hasNextPage: false,
      hasPreviousPage: false,
      isOK: false,
      message: '',
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      totalRecords: 0,
    }
  }
}

export const updateCxiDiagnosticOrderDetail = async (
  payload: AdminUpdateDxOrderRequestType,
) => {
  const emptyUpdateResponse: AdminUpdateDxOrderResponseType = {
    data: null,
    errorMessage: GENERIC_ERROR_MESSAGE,
    isSuccess: false,
  }

  try {
    const { data, status } = await api.put(
      `${endpoints.DIAGNOSTIC_UPDATE_DETAIL}`,
      payload,
    )

    if (status === HttpStatusCode.Ok) {
      return { ...data }
    } else {
      return { ...emptyUpdateResponse }
    }
  } catch (error: any) {
    console.error(
      'Update Diagnostic Booking Order Detail error: ',
      error?.message ?? 'An error occurred',
    )
  }
}

export const recomputeOrderSummary = async (
  payload: AdminDxRecomputeSummaryRequestType,
): Promise<AdminRecomputeOrderSummaryResponseType> => {
  const emptyRecomputation: AdminRecomputeOrderSummaryResponseType = {
    isSuccess: false,
    errorMessage: 'Recomputation failed',
    data: {
      totalAmount: 0,
      cashDiscount: 0,
      scpwdDiscount: 0,
      amountDue: 0,
      vat: 0,
      totalAmountDue: 0,
    },
  }

  try {
    const { data, status } = await api.post(
      endpoints.DIAGNOSTIC_RECOMPUTE_ORDER_SUMMARY,
      { ...payload },
    )

    if (status === HttpStatusCode.Ok) {
      return { ...data }
    } else {
      return { ...emptyRecomputation }
    }
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Summary Recomputation error: ',
      error?.message ?? 'An error occurred',
    )
    return { ...emptyRecomputation }
  }
}

export const getDiagnosticProceduresDetails = async (
  serviceId: string,
  siteId: string,
): Promise<ResponseDiagnosticServicesDataType> => {
  try {
    const response = await api.get(
      `${endpoints.DIAGNOSTIC_SERVICE_DETAILS}/${siteId}/${serviceId}`,
    )

    return {
      data: response.data.data,
      message: response.data.message,
      hasData: response.data.hasData,
    }
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )
    return { hasData: false, data: null, message: 'Oops Something Went Wrong!' }
  }
}

export const getAdminDxFilterOptions =
  async (): Promise<AdminDxFiltersResponseType> => {
    const emptyResponseData: AdminDxFiltersResponseType = {
      data: null,
      isSuccess: false,
      errorMessage: null,
    }
    try {
      const { data, status } = await api.get(
        endpoints.DIAGNOSTIC_ORDERS_FILTERS,
      )

      if (status === HttpStatusCode.Ok) {
        return data
      }

      return { ...emptyResponseData }
    } catch (error: any) {
      console.error(
        'Get Diagnostic Orders Filter Options error: ',
        error?.message ?? 'An error occurred',
      )

      return { ...emptyResponseData }
    }
  }

export const getMyDiagnosticBag = async (
  site: string,
): Promise<ResponseDiagnosticBagDataType> => {
  const emptyResponse = {
    appointmentOrders: [],
    walkInOrders: [],
    total: 0,
    requestingDrCode: '',
    requestingDrName: '',
    walkInDrCode: '',
    walkInDrName: '',
    prescriptionFiles: [],
    hasUploadedRxFiles: false,
    userId: '',
    location: '',
    appointmentDate: '',
    appointmentTimeSlot: '',
    note: '',
  }
  try {
    const { data, status } = await api.get(
      `${endpoints.DIAGNOSTIC_SERVICE_BAG}?site=${site}`,
    )
    if (status === HttpStatusCode.Ok) {
      const {
        appointmentOrders,
        walkInOrders,
        total,
        requestingDrCode,
        requestingDrName,
        walkInDrCode,
        walkInDrName,
        prescriptionFiles,
        hasUploadedRxFiles,
        location,
        appointmentDate,
        appointmentTimeSlot,
        userId,
        note,
      } = data.data

      return {
        appointmentOrders: formatDxOrders(appointmentOrders),
        walkInOrders: formatDxOrders(walkInOrders),
        total,
        prescriptionFiles,
        hasUploadedRxFiles,
        location,
        requestingDrCode,
        requestingDrName,
        walkInDrCode,
        walkInDrName,
        note,
        appointmentDate,
        appointmentTimeSlot:
          formatAppointmentTimeSlot(appointmentTimeSlot) ?? '',
        userId,
      }
    }

    return emptyResponse
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )

    return emptyResponse
  }
}
export const updateMyDiagnosticBag = async ({
  site,
  payload,
}: DiagnosticUpdateProcedureParamsType): Promise<DiagnosticsUpdateProcedureResponseType> => {
  try {
    const { data, status } = await api.patch(
      `${endpoints.DIAGNOSTIC_SERVICE_BAG}?site=${site}`,
      payload,
    )
    if (status === HttpStatusCode.Ok) {
      return {
        success: true,
        data: data.data,
      }
    }
    return { success: false, data: [] }
  } catch (error: any) {
    console.error(
      'Update Diagnostics Order Details error:',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return { success: false, data: [] }
  }
}

export const updateMyDxBagByProductCode = async ({
  site,
  productCode,
  payload,
}: UpdateDxBagProcedureParamsType) => {
  try {
    const { data, status } = await api.patch(
      `${endpoints.DIAGNOSTIC_SERVICE_BAG_DX}/${productCode}?site=${site}`,
      payload,
    )
    const { orders } = data.hasData

    if (status === HttpStatusCode.Ok) {
      return {
        success: true,
        data: orders,
      }
    }
    return { success: false, data: [] }
  } catch (error: any) {
    console.error(
      'Update Diagnostics Order Details error:',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return { success: false, data: [] }
  }
}

export const addProcedure = async ({
  serviceId,
  site,
  payload,
}: DiagnosticsAddProcedureParamsType): Promise<DiagnosticsAddProcedureResponseType> => {
  const emptyResponse: DiagnosticsAddProcedureResponseType = {
    success: false,
    message: ADD_PROCEEDURE_TO_BAG_MESSAGES.FAILED,
    hasData: false,
    data: null,
  }
  try {
    const { data, status } = await api.post(
      `${endpoints.DIAGNOSTICS_ADD_PROCEDURE}/${serviceId}?site=${site}`,
      payload,
    )
    if (status === HttpStatusCode.Ok) {
      const { message, hasData } = data

      const timeSlot: string = data?.data?.appointmentTimeSlot ?? {}
      const apptOrder: DxOrderType[] = data?.data?.appointmentOrders
      const walkInOrders: DxOrderType[] = data?.data?.walkInOrders
      return {
        success: true,
        message,
        hasData,
        data: {
          ...data?.data,
          appointmentOrders: formatDxOrders(apptOrder),
          walkInOrders: formatDxOrders(walkInOrders),
          appointmentTimeSlot: formatAppointmentTimeSlot(timeSlot),
        },
      }
    }
    return emptyResponse
  } catch (error: any) {
    const errorMessage =
      error?.data?.message ?? ADD_PROCEEDURE_TO_BAG_MESSAGES.FAILED
    console.error('Add procedure to bag error:', error)
    return {
      ...emptyResponse,
      message: errorMessage,
    }
  }
}

export const deleteProceduresInBag = async (
  productCodes: string[],
  site: string,
): Promise<DeleteProductsInBagResponseType> => {
  const emptyResponse: DeleteProductsInBagResponseType = {
    success: false,
    message: updateProductMessages.FAILED,
    hasData: false,
  }

  try {
    const { data, status } = await api.delete(
      endpoints.DIAGNOSTIC_SERVICE_BAG,
      {
        params: {
          site,
        },
        data: { productCodes },
      },
    )

    if (status === HttpStatusCode.Ok) {
      const { message, hasData } = data

      return {
        success: true,
        message,
        hasData,
      }
    }

    return { ...emptyResponse }
  } catch (error: any) {
    console.error('Remove procedures in diagnostics bag error:', error)
    return {
      success: false,
      message: updateProductMessages.FAILED,
      hasData: false,
    }
  }
}

export const getNormalizedDiagnosticTimeSlots = async (): Promise<Option[]> => {
  try {
    const response = await api.get(endpoints.TIME_SLOTS)

    const normalizedTimeSlots = (response.data as TimeSlotDataType[]).map(
      slot => ({
        label: slot.timeSlot,
        value: String(slot.timeSlotId),
      }),
    )

    return normalizedTimeSlots
  } catch (error: any) {
    console.error(
      'Get Diagnostics timeslot error:',
      error?.message ?? 'An error occurred',
    )

    return []
  }
}

export const getDiagnosticAvailableDates = async ({
  month,
  year,
  site,
  productCode,
}: DiagnosticAvailableDatesRequestType): Promise<GetGenericResponseType> => {
  const emptyResponse: GetGenericResponseType = {
    data: [],
    success: false,
  }
  try {
    const { data, status } = await api.get(
      endpoints.DIAGNOSTIC_AVAILABLE_DATES,
      {
        params: {
          month,
          year,
          site,
          productCode,
        },
      },
    )

    if (status === HttpStatusCode.Ok) {
      return {
        data: data,
        success: true,
      }
    }
    return { ...emptyResponse }
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )

    return { ...emptyResponse }
  }
}

export const getDiagnosticAvailableTimeSlots = async ({
  date,
  site,
  productCode,
}: DiagnosticAvailableTimeSlotRequestType): Promise<Option[]> => {
  try {
    const { data } = await api.get(endpoints.DIAGNOSTIC_AVAILABLE_TIMESLOTS, {
      params: {
        date,
        site,
        productCode,
      },
    })
    const normalizedTimeSlots = (data?.result as AvailableTimeSlotType[])
      .filter(slot => slot.isAvailable)
      .map((slot, index) => ({
        label: slot.timeSlot,
        value: String(index),
      }))
    return normalizedTimeSlots
  } catch (error: any) {
    console.error(
      'Get Diagnostics Order Details error:',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const setDiagnosticsPaymentMethod = async (
  listsOfRequestNo: { requestNo: string }[],
  paymentMethod: number,
): Promise<void> => {
  try {
    await api.post(`${endpoints.GET_DIAGNOSTIC_ORDERS}`, {
      paymentMethod,
      listsOfRequestNo,
    })
  } catch (error: any) {
    console.error(
      'Set Diagnostics Payment method error:',
      error?.message ?? 'An error occured',
    )
  }
}

export const submitDiagnosticCheckout = async ({
  site,
  walkInProductCodes,
  withAppointmentProducts,
  withAppointmentPrescriptionFiles,
  walkInPrescriptionFiles,
}: SubmitDiagnosticV2CheckoutParamsType) => {
  const emptyResponse: SubmitDiagnosticCheckoutResponseType = {
    success: false,
    message: postCheckoutMessages.FAILED,
    hasData: false,
    requestId: '',
  }
  try {
    const formData = new FormData()
    walkInProductCodes.forEach(code =>
      formData.append('walkInProductCodes', code),
    )
    withAppointmentProducts.forEach(code =>
      formData.append('withAppointmentProducts', code),
    )
    if (walkInPrescriptionFiles?.length > 0) {
      walkInPrescriptionFiles.forEach(file => {
        formData.append('walkInPrescriptionFiles', file.file)
      })
    }
    if (withAppointmentPrescriptionFiles?.length > 0) {
      withAppointmentPrescriptionFiles.forEach(file => {
        formData.append('withAppointmentPrescriptionFiles', file.file)
      })
    }
    const { data, status, headers } = await api.post(
      endpoints.DIAGNOSTIC_CHECKOUT_SUBMIT_V2,
      formData,
      {
        params: {
          site: site,
        },
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    if (status === HttpStatusCode.Ok || status === HttpStatusCode.Created) {
      const { data: orderData, message, hasData } = data
      const requestId: string = getIdFromUrl(headers.location)

      return {
        success: true,
        data: orderData,
        message,
        hasData,
        requestId,
      }
    }

    return emptyResponse
  } catch (error: any) {
    console.error('Diagnostic checkout error:', error)
    return emptyResponse
  }
}

export const cancelDiagnosticsOrder = async (
  requestId: string,
): Promise<GetDiagnosticOrderResponseType> => {
  try {
    const { data: responseData } = await api.delete(
      `${endpoints.GET_DIAGNOSTIC_ORDERS}/${requestId}`,
    )

    const { hasData, data } = responseData
    return { hasData, data }
  } catch (error: any) {
    console.error(
      'Cancel diagnostics order error:',
      error?.message ?? 'An error occurred',
    )
    return { hasData: false, data: null }
  }
}

export const getDiagnosticPatientsDirectory = async ({
  filters,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetDiagnosticPatientResponseType> => {
  try {
    const { data } = await api.post(endpoints.GET_DIAGNOSTIC_PATIENTS, {
      filters,
      sortings: [
        {
          fieldName: 'patientName',
          direction: 'asc',
        },
      ],
      pagination,
    })
    const formattedData = {
      ...data,
      data: data.data.map((patient: GetPatientDirectoryDetailsType) => ({
        ...patient,
        birthday:
          patient.birthday && !isNaN(Date.parse(patient.birthday))
            ? formatDateTime(
                new Date(patient.birthday),
                DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
              )
            : '',
      })),
    }
    return formattedData
  } catch (error: any) {
    console.error(
      'get patient diagnostics error:',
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

export const submitAdminDiagnosticBooking = async ({
  patientNo,
  walkInReferringDoctor,
  requestingDrCode,
  siteId,
  impression,
  totalAmountDue,
  appointmentDate,
  timeSlot,
  notes,
  productCodes,
  prescriptionFiles,
}: AdminDiagnosticBookingSubmitType) => {
  const emptyResponse: AdminDiagnosticBookingSubmitResponseType = {
    data: {},
    success: false,
  }
  const formData = new FormData()
  try {
    // Required fields
    formData.append('patientNo', patientNo)
    formData.append('walkInReferringDoctor', walkInReferringDoctor)
    formData.append('requestingDrCode', requestingDrCode)
    formData.append('siteId', String(siteId))
    formData.append('appointmentDate', appointmentDate)
    formData.append('timeSlot', timeSlot)
    // Optional fields
    if (impression) {
      formData.append('impression', impression)
    }
    if (totalAmountDue !== undefined) {
      formData.append('totalAmountDue', String(totalAmountDue))
    }
    if (notes) {
      formData.append('notes', notes)
    }

    // Arrays
    if (productCodes?.length) {
      productCodes.forEach(code => {
        formData.append(`productCodes`, code)
      })
    }

    if (prescriptionFiles?.length) {
      prescriptionFiles.forEach(file => {
        formData.append('prescriptionFiles', file.file)
      })
    }

    const { data, status } = await api.post(
      endpoints.ADMIN_DIAGNOSTIC_BOOKING_SUBMIT,
      formData,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    )

    if (status === HttpStatusCode.Ok) {
      return {
        success: true,
        data,
      }
    }

    return emptyResponse
  } catch (error: any) {
    console.error('Submit Diagnostic booking error:', error)
    return emptyResponse
  }
}

export const recomputeDxBookingOrderSummary = async (
  payload: AdminDxBookingRecomputeSummaryRequestType,
): Promise<AdminDxBookingRecomputeSummaryResponseType> => {
  const emptyRecomputation: AdminDxBookingRecomputeSummaryResponseType = {
    isSuccess: false,
    errorMessage: 'Recomputation failed',
    data: {
      walkinRequests: [],
      withApptRequests: [],
      totalAmount: 0,
      cashDiscount: 0,
      scpwdDiscount: 0,
      amountDue: 0,
      vat: 0,
      totalAmountDue: 0,
    },
  }

  try {
    const { data, status } = await api.post(
      endpoints.DIAGNOSTIC_ADMIN_BOOKING_RECOMPUTE_SUMMARY,
      { ...payload },
    )

    if (status === HttpStatusCode.Ok) {
      return { ...data }
    } else {
      return { ...emptyRecomputation }
    }
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Summary Recomputation error: ',
      error?.message ?? 'An error occurred',
    )
    return { ...emptyRecomputation }
  }
}

export const deleteApprovedDxProceduresBooking = async (
  referenceId: string | undefined,
  productCode: string,
) => {
  try {
    const { data, status } = await api.patch(
      `${endpoints.DIAGNOSTIC_PROCEDUTE_DELETE}/${referenceId}`,
      {
        productCodes: [productCode],
      },
    )
    if (status === HttpStatusCode.Ok) {
      return {
        success: true,
        data: data,
      }
    }
    return { success: false, data: [] }
  } catch (error: any) {
    console.error(
      'Delete Diagnostics Procedure error:',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return { success: false, data: [] }
  }
}

export const getDiagnosticFiles = async (
  fileName: string,
): Promise<Blob | null> => {
  try {
    const response = await api.get(endpoints.PHARMACY_VIEW_FILES, {
      params: {
        blobName: fileName,
      },
      responseType: 'blob',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    return response.data
  } catch (error: any) {
    console.error(
      'Get Diagnostic View Files error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return null
  }
}
