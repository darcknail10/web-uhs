/*
 * Created Date: January 14th 2025, 2:30:57 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 14th 2025, 2:32:58 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { z, ZodType } from 'zod'

const VerifyOtpSchema: ZodType<VerifyOtpFormDataType> = z.object({
  otp: z.string().nonempty().length(6),
})

export default VerifyOtpSchema
