/*
 * Created Date: February 11th 2025, 9:43:04 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 20th 2025, 12:28:12 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { z, ZodType } from 'zod'
import { getYesterdate } from '@/utils/datetimeHelper'
import { GENDER, MAX_LENGTH, MIN_LENGTH } from '@/utils/fixtures'

const CreateUserSchema: ZodType<CreateUserDataType> = z
  .object({
    firstName: z
      .string()
      .nonempty('First name is required')
      .max(MAX_LENGTH.FIRST_NAME),
    middleName: z
      .string()
      .nonempty('Middle name is required')
      .max(MAX_LENGTH.MIDDLE_NAME),
    lastName: z
      .string()
      .nonempty('Last name is required')
      .max(MAX_LENGTH.LAST_NAME),
    suffix: z.string().max(MAX_LENGTH.SUFFIX).optional(),
    gender: z.enum([GENDER.MALE, GENDER.FEMALE], {
      required_error: 'Gender is required',
      message: 'Gender is required',
    }),
    role: z.string().nonempty('User Role is required'),
    birthday: z
      .date({
        required_error: 'Birthday is required',
        invalid_type_error: 'Invalid date format',
      })
      .max(getYesterdate(), { message: 'Birthday must be in the past' }),
    emailAddress: z
      .string({
        required_error: 'Email address is required',
        invalid_type_error: 'Email address must be a string',
      })
      .nonempty('Email address is required')
      .max(MAX_LENGTH.EMAIL_ADDRESS)
      .email('Invalid email address'),
    mobileNumber: z.object(
      {
        countryCode: z.string().nonempty('Country code is required'),
        number: z
          .string()
          .nonempty('Mobile number is required')
          .max(MAX_LENGTH.MOBILE_NUMBER),
      },
      { required_error: 'Mobile number is required' },
    ),
    username: z
      .string()
      .nonempty('Username is required')
      .min(MIN_LENGTH.USERNAME, `Minimum of ${MIN_LENGTH.USERNAME} Characters`)
      .max(MAX_LENGTH.USERNAME),
    password: z
      .string()
      .nonempty('Password is required')
      .min(MIN_LENGTH.PASSWORD)
      .max(MAX_LENGTH.PASSWORD)
      .regex(/\d/, 'Password must contain at least one number')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(
        /[!@#$%^&*(),.?":{}|<> ]/,
        'Password must contain at least one special character',
      ),
    confirmPassword: z.string().nonempty('Confirm password is required'),
    department: z
      .string()
      .nonempty('Department is required')
      .max(MAX_LENGTH.DEPARTMENT),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Password do not match',
    path: ['confirmPassword'],
  })

export default CreateUserSchema
