/*
 * Created Date: January 3rd 2024, 2:58:15 pm
 * Author: Kirby Lopez
 * Last Modified: July 17th 2025, 11:19:11 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { z, ZodType } from 'zod'

const LoginSchema: ZodType<LoginFormDataType> = z.object({
  username: z.string().nonempty().min(3).max(30),
  password: z.string().nonempty().max(100),
})

export default LoginSchema
