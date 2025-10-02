/*
 * Created Date: January 16th 2025, 8:40:00 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 6th 2025, 2:10:01 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { z, ZodType } from 'zod'

const ChangeMobileSchema: ZodType<ChangeMobileFormDataType> = z.object({
  mobileNumber: z.object(
    {
      countryCode: z.string().nonempty('Country code is required'),
      number: z
        .string()
        .nonempty('Mobile number is required')
        .trim()
        .regex(/^9\d{9}$/, { message: 'Invalid mobile number format.' }),
    },
    { required_error: 'Mobile number is required' },
  ),
})

export default ChangeMobileSchema
