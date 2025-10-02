/*
 * Created Date: June 18th 2025, 7:50:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 25th 2025, 10:37:07 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import Cookies from 'universal-cookie'
import { constants, endpoints } from '@/lib/constants'
import { setupInterceptors } from '@/utils/axiosInterceptor'
import { API_MODE, UHS_SESSION } from '@/utils/fixtures'

const generateBaseUrl = (mode: string): string => {
  switch (mode) {
    case API_MODE.AUTH:
    case API_MODE.AUTH_BEARER:
      return constants.AUTH_API_URL
    case API_MODE.BASE:
      return ''
    case API_MODE.DIRECT:
      return constants.API_DIRECT
    case API_MODE.DOKI:
      return constants.DOKI_API_URL
    case API_MODE.NOTIFICATION:
      return constants.API_NOTIF_URL
    case API_MODE.RECORDS:
      return constants.API_RECORDS_URL
    case API_MODE.LIVE:
      return constants.API_LIVE
    default:
      return constants.API_URL
  }
}

const MODES_WITH_NO_SUBSCRIPTION_KEY: string[] = [
  API_MODE.NOTIFICATION,
  API_MODE.RECORDS,
  API_MODE.DIRECT,
  API_MODE.LIVE,
]

class ApiConnector {
  mode: string
  api: AxiosInstance

  constructor(mode = API_MODE.DEFAULT) {
    this.mode = mode
    this.api = axios.create({
      baseURL: generateBaseUrl(mode),
      timeout: constants.API_TIMEOUT, // Request timeout
    })

    // Request interceptor
    this.api.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const cookies: Cookies = new Cookies()
        const session = cookies.get(UHS_SESSION)

        config.headers['X-Chh-Client'] = 'uhs-portal'

        if ([API_MODE.AUTH, API_MODE.BASE].includes(this.mode)) {
          config.headers['Authorization'] = session?.token
        } else if (
          this.mode === API_MODE.AUTH_BEARER ||
          MODES_WITH_NO_SUBSCRIPTION_KEY.includes(this.mode) ||
          config.url !== endpoints.REFRESH
        ) {
          config.headers['Authorization'] = `Bearer ${session?.token}`
        }

        if (!config.headers['Content-Type']) {
          config.headers['Content-Type'] = 'application/json'
        }

        return config
      },
      (error: AxiosError) => {
        return Promise.reject(error)
      },
    )

    // Response interceptor
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response
      },
      (error: AxiosError) => {
        // Handle global errors here
        if (error.response) {
          // Server responded with a status other than 200 range
          console.error('Error response:', error.response)
        } else if (error.request) {
          // Request was made but no response received
          console.error('Error request:', error.request)
        } else {
          // Something else happened while setting up the request
          console.error('Error message:', error.message)
        }
        return Promise.reject(error)
      },
    )

    setupInterceptors(this.api)
  }
}

export default ApiConnector
