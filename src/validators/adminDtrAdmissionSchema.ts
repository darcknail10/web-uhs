/*
 * Created Date: February 24th 2025, 11:17:24 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'

const AdminDtrAdmissionSchema: ZodType<AdminDtrAdmissionFulfillmentForm> =
  z.object({
    roomNo: z.string().nonempty('Room # is required'),
    status: z.number(),
    notes: z.string(),
    timeSlotId: z
      .number({ message: 'Admission time is required' })
      .nonnegative()
      .min(1, 'Admission time is required'),
  })

const AdminDtrTableSearchFilterFormSchema: ZodType<AdminDtrTableSearchFilterForm> =
  z.object({
    requestNo: z.string(),
    patientName: z.string(),
    site: z.array(z.string()),
    status: z.string(),
  })

export { AdminDtrAdmissionSchema, AdminDtrTableSearchFilterFormSchema }
