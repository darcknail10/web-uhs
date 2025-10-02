/*
 * Created Date: June 17th 2025, 5:13:56 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 17th 2025, 5:23:46 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH, MIN_LENGTH } from '@/utils/fixtures'

const ResetPasswordLinkSchema: ZodType<ResetPasswordLinkFormDataType> =
  z.object({
    email: z
      .string()
      .nonempty('Email is required')
      .max(MAX_LENGTH.EMAIL_ADDRESS)
      .email({ message: 'Invalid email address' }),
    doctorCode: z
      .string()
      .nonempty('Doctor code is required')
      .max(MAX_LENGTH.DOCTOR_CODE)
      .min(MIN_LENGTH.DOCTOR_CODE),
  })

export default ResetPasswordLinkSchema
