/*
 * Created Date: July 7th 2025, 11:43:20 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 7th 2025, 11:44:11 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH } from '@/utils/fixtures'

const ChangePasswordDoctorSchema: ZodType<ChangeDoctorPasswordFormDataType> = z
  .object({
    newPassword: z
      .string()
      .nonempty('New password is required')
      .max(MAX_LENGTH.PASSWORD)
      .regex(/^\S+$/, 'Spaces are not allowed')
      .regex(
        /\d/,
        '', //'Password must contain at least one number'
      )
      .regex(
        /[A-Z]/,
        '', //'Password must contain at least one uppercase letter'
      )
      .regex(
        /[a-z]/,
        '', //'Password must contain at least one lowercase letter'
      )
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        '', //'Password must contain at least one special character',
      ),
    confirmPassword: z
      .string()
      .nonempty('Confirm new password is required')
      .regex(/^\S+$/, 'Spaces are not allowed'),
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    message: 'Password do not match',
    path: ['confirmPassword'],
  })

export default ChangePasswordDoctorSchema
