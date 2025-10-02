/*
 * Created Date: January 15th 2025, 5:34:01 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 29th 2025, 11:08:17 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosError, AxiosInstance, HttpStatusCode } from 'axios'
import { jwtDecode } from 'jwt-decode'
import Cookies from 'universal-cookie'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import {
  API_MODE,
  LAST_ACTIVE_TIME,
  MAINTENANCE_MODE,
  STATUS_CODE,
  UHS_SESSION,
} from '@/utils/fixtures'
import { triggerSessionExpiredModal } from '@/utils/sessionHelper'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH)
const api: AxiosInstance = apiConnector.api
const authBearerApiConnector: ApiConnector = new ApiConnector(
  API_MODE.AUTH_BEARER,
)
const authBearerApi: AxiosInstance = authBearerApiConnector.api

export const authLogin = async ({
  username,
  password,
}: UserLoginType): Promise<AuthLoginResponseType> => {
  try {
    const { data, status } = await api.post(endpoints.LOGIN, {
      userName: username,
      password,
    })
    if (status === HttpStatusCode.Ok && !data?.hasData) {
      return {
        user: null,
        error: data.message,
      }
    }

    if (status === HttpStatusCode.Ok && data?.data) {
      const {
        patientId,
        patientName,
        userName,
        firstName,
        email,
        mobileNumber,
        token,
        refreshToken,
        iconUrl,
        isPolicyAgreed,
      } = data.data

      const decodedPayload: JwtPayload = jwtDecode<JwtPayload>(token)
      const userRole: string | undefined = Object.keys(decodedPayload).find(
        key => key.toLowerCase().includes('role'),
      )
      const userDoctorCode: string | undefined = Object.keys(
        decodedPayload,
      ).find(key => key.includes('doctorCode'))

      const role = userRole ? decodedPayload[userRole] : 'Patient'
      const doctorCode = userDoctorCode
        ? (decodedPayload[userDoctorCode] as string)
        : undefined

      const user: UserType = {
        patientId,
        patientName,
        username: userName,
        firstName,
        emailAddress: email,
        mobileNumber,
        profileImage: iconUrl,
        role: role as string,
        isPolicyAgreed,
        doctorCode,
      }

      // set session cookies
      const cookies = new Cookies()
      cookies.remove(UHS_SESSION, { path: '/' }) // make sure previous value for cookie is cleared
      cookies.set(UHS_SESSION, JSON.stringify({ user, token, refreshToken }), {
        path: '/',
      })

      return {
        user,
        error: null,
      }
    } else {
      return {
        user: null,
        error: 'Invalid login',
      }
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return {
      user: null,
      error: error?.message ?? 'An error occurred',
      resp_err: error,
    }
  }
}

export const nominateUsername = async ({ username }: NominateUsernameType) => {
  try {
    const { data, status } = await authBearerApi.patch(
      endpoints.NOMINATE_USERNAME,
      {
        username: username,
      },
    )

    return { data, status }
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      return {
        error: error.response?.data ?? error.message ?? 'An error occurred',
        status: error.response?.status ?? HttpStatusCode.InternalServerError,
      }
    }

    return {
      error: 'An unknown error occurred',
      status: HttpStatusCode.InternalServerError,
    }
  }
}

export const changePassword = async ({
  password,
  newPassword,
}: ChangePasswordRequestType): Promise<{ status: number; message: string }> => {
  try {
    const response = await authBearerApi.patch(endpoints.CHANGE_PASSWORD, {
      password,
      newPassword,
    })

    return {
      status: response.status,
      message: response.data.message,
    }
  } catch (error) {
    const err = error as {
      response?: { status: number; data?: { message: string } }
    }

    return {
      status: err.response?.status ?? HttpStatusCode.InternalServerError,
      message: err.response?.data?.message ?? 'Something went wrong',
    }
  }
}

export const refreshToken = async () => {
  const cookies = new Cookies()
  const session = cookies.get(UHS_SESSION)
  try {
    const { data, status } = await api.post(endpoints.REFRESH, {
      refreshToken: session?.refreshToken,
    })

    if (data?.data && data?.hasData && status === HttpStatusCode.Ok) {
      const { token, refreshToken } = data.data

      // Update session cookies with new tokens
      cookies.set(
        UHS_SESSION,
        JSON.stringify({ ...session, token, refreshToken }),
        { path: '/' },
      )
    } else {
      console.error('Failed to refresh token: No data returned.')
      triggerSessionExpiredModal()
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (
      error.response?.status === HttpStatusCode.Unauthorized ||
      error.response?.status === HttpStatusCode.InternalServerError
    ) {
      triggerSessionExpiredModal()
    }

    throw error
  }
}

export const logout = async () => {
  const cookies = new Cookies()
  const session = cookies.get(UHS_SESSION)
  try {
    await api.post(endpoints.LOGOUT, {
      token: session?.token,
      refreshToken: session?.refreshToken,
    })
  } catch (error) {
    console.error('Failed to refresh token', error)
    throw error
  } finally {
    cookies.remove(MAINTENANCE_MODE, { path: '/' })
    cookies.remove(UHS_SESSION, { path: '/' })
    cookies.remove(MAINTENANCE_MODE, { path: '/' })
    cookies.remove(LAST_ACTIVE_TIME, { path: '/' })
    localStorage.clear()
  }
}

export const setPrivacyPolicyAcceptance = async (
  isAgreed: string,
): Promise<PolicyAgreementResponseType> => {
  try {
    const response = await authBearerApi.put(
      `${endpoints.POLICY_AGREEMENT}/${isAgreed}`,
    )
    return { ...response.data }
  } catch (error) {
    const errorMessage: string =
      error instanceof Error ? error.message : (error as string)

    return {
      isSuccess: false,
      errorMessage,
      data: 'Policy update unsuccessful',
    }
  }
}

export const saveUserNotificationSettings = async ({
  isPushNotificationEnabled,
  isPushNotificationForAdmissionEnabled,
  isPushNotificationForDischargeEnabled,
  isSmsNotificationEnabledForPatientStatus,
}: UserNotificationPreferenceRequestType): Promise<SaveUserNotificationPreferenceResponseType> => {
  const emptyResponse: SaveUserNotificationPreferenceResponseType = {
    isSuccess: false,
    errorMessage: '',
    data: '',
  }
  try {
    const response = await authBearerApi.post(
      endpoints.SAVE_USER_NOTIFICATION_PREFERENCES,
      {
        isPushNotificationEnabled,
        isPushNotificationForAdmissionEnabled,
        isPushNotificationForDischargeEnabled,
        isSmsNotificationEnabledForPatientStatus,
      },
    )
    if (response.status === STATUS_CODE.OK) {
      return {
        isSuccess: true,
        errorMessage: '',
        data: response.data.data,
      }
    }
    return emptyResponse
  } catch (error) {
    const errorMessage: string =
      error instanceof Error ? error.message : (error as string)
    return {
      ...emptyResponse,
      errorMessage,
    }
  }
}

export const userNotificationPreferences =
  async (): Promise<GetUserNotificationPreferenceResponseType> => {
    const emptyResponse: GetUserNotificationPreferenceResponseType = {
      isSuccess: false,
      errorMessage: '',
      data: {} as UserNotificationPreferenceRequestType,
    }
    try {
      const response = await authBearerApi.get(
        endpoints.USER_NOTIFICATION_PREFERENCES,
      )
      if (response.status === STATUS_CODE.OK) {
        return {
          isSuccess: true,
          errorMessage: '',
          data: response.data.data,
        }
      }
      return emptyResponse
    } catch (error) {
      const errorMessage: string =
        error instanceof Error ? error.message : (error as string)
      return {
        ...emptyResponse,
        errorMessage,
      }
    }
  }
