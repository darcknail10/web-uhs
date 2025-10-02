/*
 * Created Date: January 10th 2025, 2:52:02 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 12th 2025, 4:35:13 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */
/*
 * Created Date: January 9th 2025, 7:09:18 am
 * Author: Kirby Lopez
 * Last Modified: January 10th 2025, 12:21:14 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { z, ZodType } from 'zod'
import { getYesterdate } from '@/utils/datetimeHelper'
import { GENDER, MAX_LENGTH } from '@/utils/fixtures'

const AccountRecoverySchema: ZodType<AccountFormDataType> = z.object({
  firstName: z
    .string()
    .nonempty()
    .max(MAX_LENGTH.FIRST_NAME)
    .regex(
      /^[a-zA-ZñÑ0-9!@#$%^&*(),.?":{}|<>-\s]*$/,
      'First name can only contain alphanumeric characters and special characters',
    ),
  middleName: z
    .string()
    .nonempty('Middle name is required')
    .max(MAX_LENGTH.MIDDLE_NAME)
    .regex(
      /^[a-zA-ZñÑ0-9!@#$%^&*(),.?":{}|<>-\s]*$/,
      'Middle name can only contain alphanumeric characters and special characters',
    ),
  lastName: z
    .string()
    .nonempty('Last name is required')
    .max(MAX_LENGTH.LAST_NAME)
    .regex(
      /^[a-zA-ZñÑ0-9!@#$%^&*(),.?":{}|<>-\s]*$/,
      'Last name can only contain alphanumeric characters and special characters',
    ),
  suffix: z
    .string()
    .max(MAX_LENGTH.SUFFIX)
    .regex(
      /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>-]*$/,
      'Suffix name can only contain alphanumeric characters and special characters',
    )
    .optional(),
  gender: z.enum([GENDER.MALE, GENDER.FEMALE], {
    required_error: 'Gender is required',
  }),
  birthday: z
    .date({
      required_error: 'Birthday is required',
      invalid_type_error: 'Invalid date format',
    })
    .max(getYesterdate(), { message: 'Birthday must be in the past' }),
})

export default AccountRecoverySchema
