/*
 * Created Date: January 16th 2025, 9:26:22 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 16th 2025, 10:05:45 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH } from '@/utils/fixtures'

const ChangePasswordSchema: ZodType<ChangePasswordFormDataType> = z
  .object({
    oldPassword: z
      .string()
      .nonempty('Current password is required')
      .max(MAX_LENGTH.PASSWORD)
      .regex(/^\S+$/, 'Spaces are not allowed'),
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

export default ChangePasswordSchema
