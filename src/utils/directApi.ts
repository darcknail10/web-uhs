/*
 * Created Date: February 13th 2025, 12:10:39 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 13th 2025, 9:53:39 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import Cookies from 'universal-cookie'
import { constants } from '@/lib/constants'

import { UHS_SESSION } from './fixtures'

// Create an instance of axios
const api = axios.create({
  baseURL: 'https://api.chonghua.com.ph',
  timeout: constants.API_TIMEOUT, // Request timeout
})

// Request interceptor
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const cookies = new Cookies()
    const session = cookies.get(UHS_SESSION)

    config.headers['Authorization'] = `Bearer ${session?.token}`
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

export default api
