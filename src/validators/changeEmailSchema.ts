/*
 * Created Date: January 16th 2025, 7:09:28 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 16th 2025, 7:11:01 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { z, ZodType } from 'zod'
import { MAX_LENGTH } from '@/utils/fixtures'

const ChangeEmailSchema: ZodType<ChangeEmailFormDataType> = z.object({
  emailAddress: z
    .string({
      required_error: 'Email address is required',
      invalid_type_error: 'Email address must be a string',
    })
    .max(
      MAX_LENGTH.EMAIL_ADDRESS,
      'Email Address textfield should accept a maximum of 100 characters.',
    )
    .email('Invalid email address'),
})

export default ChangeEmailSchema
