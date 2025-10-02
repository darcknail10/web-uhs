import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH)
const api: AxiosInstance = apiConnector.api

export const getRoleOptions = async () => {
  try {
    const { data: responseData } = await api.get(
      `${endpoints.GET_ROLE_OPTIONS}`,
    )

    const { isSuccess, errorMessage, data } = responseData

    return { isSuccess, errorMessage, data }
  } catch (error: unknown) {
    console.error('Get Role Options error:', error ?? 'An error occurred')
    return { isSuccess: false, errorMessage: null, data: [] }
  }
}
