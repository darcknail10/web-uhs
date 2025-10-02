/*
 * Created Date: March 18th 2025, 10:57:04 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { NextResponse } from 'next/server'
import { AxiosInstance, HttpStatusCode } from 'axios'
import Cookies from 'universal-cookie'
import { endpoints } from '@/lib/constants'
import { logout, refreshToken } from '@/services/authService'

import { MAINTENANCE_MODE, UHS_SESSION } from './fixtures'

let isRefreshing = false
let failedQueue: {
  resolve: (value: string) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reject: (reason?: any) => void
}[] = []

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(promise => {
    if (token) {
      promise.resolve(token)
    } else {
      promise.reject(error)
    }
  })
  failedQueue = []
}

export const setupInterceptors = (apiInstance: AxiosInstance) => {
  // Handle Expired Token in Responses
  apiInstance.interceptors.response.use(
    response => response,
    async error => {
      const originalRequest = error.config

      if (
        error.response?.status === HttpStatusCode.Unauthorized &&
        originalRequest?.url !== endpoints.REFRESH
      ) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject })
          })
            .then(token => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              return apiInstance(originalRequest)
            })
            .catch(err => Promise.reject(err))
        }

        originalRequest._retry = true
        isRefreshing = true

        try {
          await refreshToken()

          // Retry all queued requests with the new token
          const cookies = new Cookies()
          const session = cookies.get(UHS_SESSION)

          processQueue(null, session?.accessToken)
          isRefreshing = false

          originalRequest.headers.Authorization = `Bearer ${session?.accessToken}`
          return apiInstance(originalRequest)
        } catch (refreshError) {
          processQueue(refreshError, null)
          isRefreshing = false
          return Promise.reject(refreshError)
        }
      } else if (error.response?.status === HttpStatusCode.ServiceUnavailable) {
        const cookies = new Cookies()
        const { isMaintenance } = error.response.data

        if (isMaintenance || cookies.get(MAINTENANCE_MODE)) {
          try {
            await logout()
          } catch (error) {
            return Promise.reject(error)
          } finally {
            NextResponse.redirect(
              new URL('/maintenance', window.location.origin),
            )
          }
        }
      }
      return Promise.reject(error)
    },
  )
}
