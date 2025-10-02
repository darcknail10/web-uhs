/*
 * Created Date: March 9th 2025, 12:27:32 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { z, ZodType } from 'zod'
import { DEFAULT_WALKIN_DOCTORS_SELECTION } from '@/utils/mapper'

const AdminDxTableSearchFilterFormSchema: ZodType<AdminDxTableSearchFilterForm> =
  z.object({
    requestNo: z.string(),
    patientName: z.string(),
    site: z.array(z.string()),
    department: z.array(z.string()),
    status: z.string(),
    createdBy: z.string(),
  })

const AdminDxBookingFormSchema: ZodType<AdminDxBookingFormSchema> = z
  .object({
    patientName: z.object({
      label: z.string(),
      value: z.string().nonempty('Patient name is required'),
    }),
    patientNo: z.string(),
    birthday: z.string().optional(),
    mobileNumber: z.string().optional(),
    requestingDoctor: z.object({
      label: z.string(),
      value: z.string().nonempty('Doctor is required'),
    }),
    nameOfDoctor: z.string().optional(),
    site: z.object({
      label: z.string(),
      value: z.string().nonempty('Site is required'),
    }),
    department: z.object({
      label: z.string(),
      value: z.string().nonempty('Department is required'),
    }),
    diagnosticsAndProcedures: z.object({
      label: z.string(),
      value: z.string().nonempty('Diagnostics and procedure is required'),
      isPrescription: z.string().optional(),
      isAppointment: z.boolean().optional(),
    }),
    appointmentDate: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (
      val.requestingDoctor?.value === DEFAULT_WALKIN_DOCTORS_SELECTION.value &&
      !val.nameOfDoctor
    ) {
      ctx.addIssue({
        path: ['nameOfDoctor'],
        message: 'Name of doctor is required for walk-in patients',
        code: z.ZodIssueCode.custom,
      })
    }
  })

export { AdminDxTableSearchFilterFormSchema, AdminDxBookingFormSchema }
