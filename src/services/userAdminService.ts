/*
 * Created Date: February 11th 2025, 8:34:09 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: July 11th 2025, 1:53:07 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api
const authApiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH_BEARER)
const authApi: AxiosInstance = authApiConnector.api

const dataMapperForSelection = (
  items: UserAdminRoleDataTypes,
): SelectionDataType[] => {
  return items.data.map(item => {
    return { value: item.id, label: item.name }
  })
}

export const getAdminRoles = async (): Promise<SelectionDataType[]> => {
  try {
    const response = await authApi.get(endpoints.GET_USER_ROLE)
    const selectionValues = dataMapperForSelection(response.data)

    return selectionValues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return [{ value: '1', label: 'Admin' }]
  }
}

const dataMapperForDepartmentSelection = (
  data: DepartmentResponseDataType,
): SelectionDataType[] => {
  const departments = data.departments.map(item => ({
    value: item.departmentId + '',
    label: item.description,
  }))

  return departments.filter(
    (obj, index, self) =>
      index === self.findIndex(item => item.value === obj.value),
  )
}

export const getDepartmentSelection = async (): Promise<
  SelectionDataType[]
> => {
  try {
    const response = await api.get(endpoints.DEPARTMENT)
    const selectionValues = dataMapperForDepartmentSelection(response.data.data)

    return selectionValues
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return [{ value: '1', label: 'Admin' }]
  }
}

type ResponseRegisterNewUserDataType = {
  data: object | null
  errorMessage: string
  isSuccess: boolean
}

export const registerNewUser = async (
  params: AdminRegisterUserParamsDataType,
): Promise<ResponseRegisterNewUserDataType & { hasData: boolean }> => {
  try {
    const response = await authApi.post(endpoints.ADMIN_ADD_USER, params)

    return {
      data: response.data?.data,
      errorMessage: response.data?.errorMessage,
      isSuccess: response.data?.isSuccess,
      hasData: response.data?.hasData,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      data: null,
      errorMessage: 'Something Went Wrong.',
      isSuccess: false,
      hasData: false,
    }
  }
}

export const updateExistingUser = async (
  params: AdminRegisterUserParamsDataType,
): Promise<ResponseRegisterNewUserDataType> => {
  try {
    const response = await api.put(endpoints.ADMIN_UPDATE_USER, params)

    return {
      data: response.data?.data,
      errorMessage: response.data?.errorMessage,
      isSuccess: response.data?.isSuccess,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      data: null,
      errorMessage: 'Something Went Wrong.',
      isSuccess: false,
    }
  }
}

export const getAdminUsers = async (
  params: GetAdminUsersParamsDataTypes,
): Promise<GedAdminResponseDataType> => {
  try {
    const { data } = await authApi.post(endpoints.ADMIN_USERS, params)

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      message: 'Ops Something went wrong',
      isOK: false,
      data: [],
      totalRecords: 0,
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    }
  }
}

export const getAdminUserDetails = async (
  userId: string,
): Promise<GetAdminUserDetailsResponseType> => {
  try {
    const { data } = await api.get(
      `${endpoints.ADMIN_USERS}/getByUserId/${userId}`,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      data: null,
      isSuccess: false,
      errorMessage: GENERIC_ERROR_MESSAGE,
    }
  }
}
