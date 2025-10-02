/*
 * Created Date: May 13th 2025, 11:01:32 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'

const AdminMedRecordsTableSearchFilterFormSchema: ZodType<AdminMedRecordsTableSearchFilterForm> =
  z.object({
    requestNo: z.string(),
    accountNo: z.string(),
    patientName: z.string(),
    site: z.array(z.string()),
    status: z.string(),
  })

const AdminRecordRequestFulfillmentFormSchema: ZodType<AdminRecordRequestFulfillmentForm> =
  z.object({
    notes: z.string().optional(),
    orderDetailsLists: z.array(
      z.object({
        accountNo: z.string(),
        orderStatus: z.union([z.string(), z.number()]),
        orders: z.array(
          z.object({
            orderId: z.number().optional(),
            files: z.array(z.custom<FileUploadType>()).optional(),
          }),
        ),
      }),
    ),
  })

export {
  AdminRecordRequestFulfillmentFormSchema,
  AdminMedRecordsTableSearchFilterFormSchema,
}
