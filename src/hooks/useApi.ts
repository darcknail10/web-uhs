/*
 * Created Date: January 14th 2025, 11:25:08 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 18th 2025, 9:21:55 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { useCallback, useState } from 'react'
import { AxiosInstance } from 'axios'
import { useApiStore } from '@/state/useApiStore'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

interface ApiState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
}

interface ApiCallParams {
  url: string
  method?: HttpMethodType
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  headers?: any
}

export function useApi<T>(uniqueKey: string) {
  const [localState, setLocalState] = useState<ApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  })

  const setRequest = useApiStore(state => state.setRequest)
  const clearRequest = useApiStore(state => state.clearRequest)

  const apiCall = useCallback(
    async ({
      url,
      method = 'GET',
      data = null,
      params = null,
      headers = {},
    }: ApiCallParams): Promise<T> => {
      setLocalState({ data: null, isLoading: true, error: null })

      try {
        const response = await api({
          url,
          method,
          data,
          params,
          headers,
        })

        const result: T = response.data

        setLocalState({ data: result, isLoading: false, error: null })
        setRequest(uniqueKey, { data: result, isLoading: false, error: null })

        return result
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        const errorMsg =
          error.response?.data?.message || error.message || 'An error occurred'

        setLocalState({ data: null, isLoading: false, error: errorMsg })
        setRequest(uniqueKey, { data: null, isLoading: false, error: errorMsg })

        throw error
      }
    },
    [uniqueKey, setRequest],
  )

  const clearLocalRequest = useCallback(() => {
    setLocalState({ data: null, isLoading: false, error: null })
    clearRequest(uniqueKey)
  }, [uniqueKey, clearRequest])

  return {
    ...localState,
    apiCall,
    clearLocalRequest,
  }
}
