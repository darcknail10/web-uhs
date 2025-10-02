/*
 * Created Date: February 12th 2025, 1:58:05 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 25th 2025, 1:48:35 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import {
  addToBagMessages,
  BOOLEAN_STRING,
  emptyPharmarcyOrderInfo,
  GENERIC_ERROR_MESSAGE,
  postCheckoutMessages,
  updateProductMessages,
} from '@/utils/fixtures'
import { getIdFromUrl } from '@/utils/stringHelper'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getPharmacyList = async (
  location: string,
  search: string,
  pageNumber: number,
  pageSize: number,
) => {
  try {
    const { data } = await api.get(endpoints.PHARMACY_PRODUCTS, {
      params: {
        location: location === '-' ? 'cebu' : location,
        search,
        pageNumber,
        pageSize,
      },
    })

    return data
  } catch (error) {
    console.error('Get Pharmacy List error: ', error)
    return error ?? GENERIC_ERROR_MESSAGE
  }
}

export const getProductDetails = async (
  productId: string,
  location: string,
): Promise<GetProductDetailsResponseType> => {
  try {
    const { data } = await api.get(
      `${endpoints.PHARMACY_PRODUCTS}/${productId}`,
      {
        params: {
          location,
        },
      },
    )

    return data
  } catch (error) {
    console.error('Get Product Detail error: ', error)
    return {
      data: {} as ProductDetailType,
      message: GENERIC_ERROR_MESSAGE,
      hasData: false,
    }
  }
}

export const getPharmacyBag = async (
  site: PharmacySiteType,
): Promise<GetPharmacyBagResponseType> => {
  const emptyResponse: GetPharmacyBagResponseType = {
    location: '-',
    data: [],
    message: 'User bag retrieved',
    hasData: false,
    totalRecords: 0,
    pageNumber: 1,
    pageSize: 10,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  }

  if (!site) {
    return emptyResponse
  }

  try {
    const { data, status } = await api.get(`${endpoints.PHARMACY_BAG}`, {
      params: { location: site, pageSize: 10, pageNumber: 1, search: '' },
    })

    if (status === HttpStatusCode.Ok) {
      const {
        data: { orders, location },
        message,
        hasData,
        totalRecords,
        pageNumber,
        pageSize,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      } = data

      const formattedResults: BagItemType[] = orders.map(
        (result: BagItemType & ProductDetailType) => {
          return {
            productCode: result.productCode,
            genericName: result.genericName,
            brandName: result.brandName,
            imageUrl: result.imageUrl,
            description: result.unitOfMeasure,
            price: result.price,
            quantity: result.quantity || result.qty,
            subTotal: result.subTotal,
            isPrescriptionRequired: result.isPrescriptionRequired,
          }
        },
      )

      return {
        location,
        data: formattedResults,
        message,
        hasData,
        totalRecords,
        pageNumber,
        pageSize,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      }
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Get pharmacy bag error:', error)
    return {
      ...emptyResponse,
      message: GENERIC_ERROR_MESSAGE,
    }
  }
}

export const addProductToBag = async (
  payload: AddToBagRequestType,
): Promise<AddToBagResponseType> => {
  const { location, productCode, qty } = payload
  const emptyResponse: AddToBagResponseType = {
    success: false,
    message: addToBagMessages.FAILED,
    hasData: false,
    data: [],
  }
  try {
    const { data, status } = await api.post(
      `${endpoints.PHARMACY_PRODUCTS}/${productCode}?location=${location}`,
      { qty },
    )

    if (status === HttpStatusCode.Ok) {
      const { message, hasData } = data

      const formattedResults: BagItemType[] = data.data?.orders?.map(
        (result: BagItemType & ProductDetailType) => {
          return {
            productCode: result.productCode,
            genericName: result.genericName,
            brandName: result.brandName,
            imageUrl: result.imageUrl,
            description: result.unitOfMeasure,
            price: result.price,
            quantity: result.quantity || result.qty,
            subTotal: result.subTotal,
            isPrescriptionRequired: result.isPrescriptionRequired,
          }
        },
      )
      return {
        success: message === addToBagMessages.SUCCESS,
        message,
        hasData,
        data: formattedResults,
      }
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Add product to bag error:', error)
    return {
      ...emptyResponse,
      message: updateProductMessages.FAILED,
    }
  }
}

export const updateProductInBag = async ({
  site,
  productCode,
  qty,
}: UpdateProductInBagParamsType): Promise<UpdateProductInBagResponseType> => {
  const emptyResponse: UpdateProductInBagResponseType = {
    success: false,
    message: updateProductMessages.FAILED,
    hasData: false,
  }

  try {
    const { data, status } = await api.patch(
      `${endpoints.PHARMACY_BAG}?location=${site}`,
      { orders: [{ productCode, qty }] },
    )

    if (status === HttpStatusCode.Ok) {
      const { message, hasData } = data

      return {
        success: message === updateProductMessages.SUCCESS,
        message,
        hasData,
      }
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Update product in bag error:', error)
    return {
      ...emptyResponse,
      message: updateProductMessages.FAILED,
    }
  }
}

export const deleteProductsInBag = async (
  site: PharmacySiteType,
  productCodes: string[],
): Promise<DeleteProductsInBagResponseType> => {
  const emptyResponse: DeleteProductsInBagResponseType = {
    success: false,
    message: updateProductMessages.FAILED,
    hasData: false,
  }

  try {
    const orders = productCodes.map(productCode => ({ productCode, qty: 0 }))

    const { data, status } = await api.patch(
      `${endpoints.PHARMACY_BAG}?location=${site}`,
      { orders },
    )

    if (status === HttpStatusCode.Ok) {
      const { message, hasData } = data

      return {
        success: message === updateProductMessages.SUCCESS,
        message,
        hasData,
      }
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Remove items in bag error:', error)
    return {
      ...emptyResponse,
      message: updateProductMessages.FAILED,
    }
  }
}

export const getPharmacyCheckout = async (
  productCodes: string[],
  location: PharmacySiteType,
  hasDiscount: boolean,
): Promise<GetCheckoutItemsResponseType> => {
  const emptyResponse: GetCheckoutItemsResponseType = {
    data: {
      orders: [],
      totalOrder: 0,
      cashDiscount: 0,
      seniorOrPwdDiscount: 0,
      amountDue: 0,
      vat: 0,
      totalAmountDue: 0,
    },
    message: 'No data found',
    hasData: false,
  }
  try {
    const { data, status } = await api.post(
      endpoints.PHARMACY_CHECKOUT,
      {
        productCodes,
      },
      {
        params: {
          location,
          hasDiscount,
        },
      },
    )

    if (status === HttpStatusCode.Ok) {
      return data
    }

    return emptyResponse

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Get Pharmacy Checkout error:', error)
    return emptyResponse
  }
}

export const submitPharmacyCheckout = async ({
  site,
  productCodes,
  hasDiscount,
  note,
  prescriptionFiles,
  idFile,
}: SubmitPharmacyCheckoutParamsType) => {
  const emptyResponse: SubmitPharmacyCheckoutResponseType = {
    success: false,
    message: postCheckoutMessages.FAILED,
    hasData: false,
    requestId: '',
  }
  try {
    const applyDiscount = hasDiscount
      ? BOOLEAN_STRING.TRUE
      : BOOLEAN_STRING.FALSE
    const formData = new FormData()
    if (note) {
      formData.append('Note', note ?? '')
    }

    productCodes.forEach(code => formData.append('ProductCodes', code))

    if (prescriptionFiles && prescriptionFiles?.length > 0) {
      prescriptionFiles.forEach(file => {
        formData.append('PrescriptionFiles', file.file)
      })
    }

    if (idFile && idFile?.length > 0) {
      formData.append('IdFile', idFile.file)
    }

    const { data, status, headers } = await api.post(
      endpoints.PHARMACY_CHECKOUT_SUBMIT,
      formData,
      {
        params: {
          location: site,
          hasDiscount: applyDiscount,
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
        success: message === postCheckoutMessages.SUCCESS,
        data: orderData,
        message,
        hasData,
        requestId,
      }
    }

    return emptyResponse
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Submit Pharmacy Checkout error:', error)
    return emptyResponse
  }
}

export const getMedicineOrdersList = async ({
  filters,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetMedicineOrdersResponseType> => {
  try {
    const { data } = await api.post(endpoints.PHARMACY_LIST, {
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
      'Get Medicine Orders error: ',
      error?.message ?? 'An error occurred',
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

export const getPharmacyRequestDetails = async ({
  serviceRequestId,
}: PharmacyRequestDetailsRequestType): Promise<PharmacyRequestDetailResponseType> => {
  try {
    const { data } = await api.get<{ data: PharmacyRequestDetailResponseType }>(
      `${endpoints.PHARMACY_REQUEST_DETAILS}`,
      {
        params: { serviceRequestId },
      },
    )

    return data.data
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Pharmacy Request Detail error:', error.message)
    } else {
      console.error(
        'Pharmacy Request Detail error:',
        'An unknown error occurred',
      )
    }
    throw error
  }
}

export const updatePharmacyOrderDetail = async (
  updatedOrderDetails: AdminPharmacyUpdateType,
): Promise<AdminUpdatePharmacyOrderResponseType> => {
  const emptyUpdateReponse: AdminUpdatePharmacyOrderResponseType = {
    data: null,
    errorMessage: GENERIC_ERROR_MESSAGE,
    isSuccess: false,
  }

  try {
    const { data, status } = await api.put(
      `${endpoints.PHARMACY_UPDATE_DETAILS}`,
      updatedOrderDetails,
    )

    if (status === HttpStatusCode.Ok) {
      return { ...data }
    } else {
      return { ...emptyUpdateReponse }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Update Pharmacy Order Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return { ...emptyUpdateReponse }
  }
}

export const getPharmacyOrderDetail = async (
  requestId: string,
): Promise<PharmarcyOrderResponseType> => {
  try {
    const { data } = await api.get(
      `${endpoints.PHARMACY_ORDER_DETAIL}/${requestId}`,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      ...emptyPharmarcyOrderInfo,
    }
  }
}

export const getPharmacyOrder = async (
  serviceRequestId: string,
): Promise<GetPharmacyOrderResponseType> => {
  try {
    const { data } = await api.get(
      `${endpoints.PHARMACY_ORDERS}/${serviceRequestId}`,
    )

    return data.data
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Get Pharmacy Order error:', error.message)
    } else {
      console.error('Get Pharmacy Order error:', 'An unknown error occurred')
    }
    throw error
  }
}

export const cancelPharmacyOrder = async (
  serviceRequestId: string,
): Promise<GetPharmacyOrderResponseType> => {
  try {
    const { data } = await api.delete(
      `${endpoints.PHARMACY_ORDERS}/${serviceRequestId}`,
    )

    return data.data
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('Cancel Pharmacy Order error:', error.message)
    } else {
      console.error('Cancel Pharmacy Order error:', 'An unknown error occurred')
    }
    throw error
  }
}

export const recomputeOrderSummary = async (
  payload: AdminRecomputeOrderSummaryRequestType,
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
      endpoints.PHARMACY_RECOMPUTE_ORDER_SUMMARY,
      { ...payload },
    )

    if (status === HttpStatusCode.Ok) {
      return { ...data }
    } else {
      return { ...emptyRecomputation }
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Summary Recomputation error: ',
      error?.message ?? 'An error occurred',
    )
    return { ...emptyRecomputation }
  }
}

export const getPharmaFilterOptions =
  async (): Promise<AdminPharmacyFiltersResponseType> => {
    const emptyResponseData: AdminPharmacyFiltersResponseType = {
      data: null,
      isSuccess: false,
      errorMessage: null,
    }
    try {
      const { data, status } = await api.get(endpoints.PHARMACY_ORDERS_FILTERS)

      if (status === HttpStatusCode.Ok) {
        return data
      }

      return { ...emptyResponseData }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Pharmacy Service Request Status error: ',
        error?.message ?? 'An error occurred',
      )

      return { ...emptyResponseData }
    }
  }

export const getPharmaFiles = async (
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Pharmacy View Files error: ',
      error?.message ?? GENERIC_ERROR_MESSAGE,
    )

    return null
  }
}
