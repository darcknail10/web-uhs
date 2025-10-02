/*
 * Created Date: February 18th 2025, 2:58:29 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 18th 2025, 8:26:36 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const generateCheckoutUrl = async (
  params: GenerateCheckoutUrlParamsType,
) => {
  const emptyResponse: GenerateCheckoutUrlResponseType = {
    success: false,
    checkoutUrl: null,
  }

  try {
    const { data, status } = await api.post(endpoints.ONLINE_PAYMENT, null, {
      params,
    })

    if (status === HttpStatusCode.Ok) {
      return {
        success: true,
        checkoutUrl: data,
      }
    }

    return emptyResponse
  } catch (error) {
    console.error('Generate Checkout URL error: ', error ?? 'An error occurred')
    return emptyResponse
  }
}
