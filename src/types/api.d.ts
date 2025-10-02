/*
 * Created Date: January 16th 2025, 9:24:17 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 18th 2025, 2:51:17 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

type HttpMethodType = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

type GetHMOListResponseType = {
  insuranceCode: string
  insuranceName: string
}

type SearchDoctorsByHmoResponseType = {
  doctorsList: string[]
  sites: string[]
}

type OtpApiToUseType = 'register_otp' | 'change_email_otp'

type JwtPayload = {
  [key: string]: string | number | boolean
}
