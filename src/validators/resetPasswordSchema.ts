/*
 * Created Date: January 13th 2025, 3:46:22 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 4:01:23 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH } from '@/utils/fixtures'

const ResetPasswordSchema: ZodType<ResetPasswordFormDataType> = z.object({
  password: z
    .string()
    .nonempty('Password is required')
    .max(MAX_LENGTH.PASSWORD),
  confirmPassword: z
    .string()
    .nonempty('Confirm password is required')
    .max(MAX_LENGTH.PASSWORD),
})

export default ResetPasswordSchema
