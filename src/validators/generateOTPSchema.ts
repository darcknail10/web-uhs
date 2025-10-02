/*
 * Created Date: January 15th 2025, 4:00:02 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'

const GenerateOTPSchema: ZodType<GenerateOTPFormDataType> = z
  .object({
    mobile: z.boolean(),
    email: z.boolean(),
  })
  .refine(data => data.mobile || data.email, {
    message: 'Select at least one option',
  })

export default GenerateOTPSchema
