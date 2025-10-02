/*
 * Created Date: March 4th 2025, 11:51:45 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'

type QuantityStepperFormDataType = {
  stepperInput: number
}

export const QuantityStepperSchema = (
  minValue: number,
  maxValue?: number,
): ZodType<QuantityStepperFormDataType> => {
  return z.object({
    stepperInput: z
      .number()
      .min(minValue, {
        message: `Value should be greater than or equal to ${minValue}`,
      })
      .refine(val => (maxValue !== undefined ? val <= maxValue : true), {
        message: 'Fulfilled qty exceeds order',
      }),
  })
}
