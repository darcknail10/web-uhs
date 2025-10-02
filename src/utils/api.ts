/*
 * Created Date: January 14th 2025, 11:18:17 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 30th 2025, 10:57:34 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import Cookies from 'universal-cookie'
import { constants, endpoints } from '@/lib/constants'

import { setupInterceptors } from './axiosInterceptor'
import { UHS_SESSION } from './fixtures'

// Create an instance of axios
const api = axios.create({
  baseURL: 'https://prod-pxiuhs-api.chonghua.com.ph/uhspxi/api/pxi',
  timeout: constants.API_TIMEOUT,
})

// Request interceptor
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const cookies = new Cookies()
    const session = cookies.get(UHS_SESSION)

    if (config.url !== endpoints.REFRESH) {
      config.headers['Authorization'] = `Bearer ${session?.token}`
    }
    config.headers['Ocp-Apim-Subscription-Key'] =
      'a5057dac9afd4da194f354f6f5522f95'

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
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error: AxiosError) => {
    console.log(error)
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

setupInterceptors(api)

export default api
