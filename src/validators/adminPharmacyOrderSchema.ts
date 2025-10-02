/*
 * Created Date: February 25th 2025, 6:42:23 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'
import { BRANCH } from '@/utils/fixtures'

const AdminOrderFulfillmentFormSchema: ZodType<AdminOrderFulfillmentForm> = z
  .object({
    customerType: z.string().optional(),
    discountId: z.string().max(25).optional(),
    note: z.string().optional(),
    posNo: z
      .string()
      .max(15)
      .optional()
      .refine(val => !val || /^[a-zA-Z0-9]+$/.test(val), {
        message: 'POS No. must be alphanumeric',
      }),
    site: z.string().optional(),
    fulfillmentStatus: z
      .union([z.string(), z.number()])
      .transform(value =>
        typeof value === 'string' ? parseFloat(value) : value,
      )
      .refine(value => !isNaN(value), {
        message: 'Fulfillment status must be a valid number',
      }),
  })
  .refine(
    data => {
      if (data.customerType === 'CASH-PHA-SNR' && !data.discountId) {
        return false
      }
      return true
    },
    {
      message: 'SC/PWD ID Number is required',
      path: ['discountId'],
    },
  )
  .refine(
    data => {
      if (data.site === BRANCH.MEDICAL_MALL && data.posNo == '') {
        return false
      }
      return true
    },
    {
      message: 'POS No. is required',
      path: ['posNo'],
    },
  ) as unknown as ZodType<AdminOrderFulfillmentForm>

const AdminPharmaTableSearchFilterFormSchema: ZodType<AdminPharmaTableSearchFilterForm> =
  z.object({
    requestNo: z.string(),
    patientName: z.string(),
    site: z.array(z.string()),
    status: z.string(),
  })

export {
  AdminOrderFulfillmentFormSchema,
  AdminPharmaTableSearchFilterFormSchema,
}
