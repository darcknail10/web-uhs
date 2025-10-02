/*
 * Created Date: January 13th 2025, 5:39:45 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 18th 2025, 3:13:55 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH, MODE_OF_PAYMENT } from '@/utils/fixtures'

export const AccountProfileSchema = z.object({
  firstName: z.string().nonempty(),
  middleName: z.string().nonempty(),
  lastName: z.string().nonempty(),
  gender: z.string().nonempty(),
  dateOfBirth: z.date(),
  email: z.string().nonempty(),
  mobile: z.string().nonempty(),
  userName: z.string().nonempty(),
})

export const AccountDoctorProfileSchema = z.object({
  ...AccountProfileSchema.shape,
  doctorCode: z.string().nonempty(),
  nationality: z.string().nonempty(),
  title: z.string().nonempty(),
  ptrNumber: z.string().nonempty(),
  s2Number: z.string().nonempty(),
  mainSpeciality: z.string().nonempty(),
  subSpeciality: z.string().nonempty(),
  prcLicenseExpiry: z.string().nonempty(),
  prcLicenseExpirationDaysLeft: z.string().nonempty(),
  phicAccreditationExpiry: z.string().nonempty(),
  phicAccreditationExpirationDaysLeft: z.string().nonempty(),
})

interface IAccountPaymentSchema {
  patientNo: string
  accountNo: string
  receivedFrom: string
  description: string
  officialReceiptTo: string
  contactNo: MobileNumberType
  amount: number
  modeOfPayment: string
}

export const AccountPaymentSchema: ZodType<IAccountPaymentSchema> = z.object({
  patientNo: z.string().nonempty(),
  accountNo: z.string().nonempty(),
  receivedFrom: z.string().nonempty(),
  description: z.string().nonempty(),
  officialReceiptTo: z.string().nonempty(),
  contactNo: z
    .object({
      countryCode: z.string().nonempty('Country code is required'),
      number: z
        .string()
        .nonempty('Mobile number is required')
        .max(MAX_LENGTH.MOBILE_NUMBER),
    })
    .refine(data => data.number.length > 0, {
      message: 'Mobile number is required',
      path: ['number'],
    }),
  amount: z.number().gt(0, { message: 'Invalid Amount' }),
  modeOfPayment: z.enum([MODE_OF_PAYMENT.ALL], {
    required_error: 'Mode of Payment is required',
    message: 'Mode of Payment is required',
  }),
})
