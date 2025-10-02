/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 2nd 2025, 7:07:50 pm
 * ---------------------------------------------
 */

import { z, ZodType } from 'zod'

const ConsultationSchema: ZodType<ConsultationFormDataType> = z.object({
  specialization: z.string().nonempty(),
  doctorName: z.string().nonempty(),
  patientName: z.string().nonempty(),
  birthdate: z.date(),
  gender: z.string().nonempty(),
  nationality: z.string().nonempty(),
  contactNo: z.string().nonempty(),
  address: z.string().nonempty(),
  appointmentDate: z.date(),
  appointmentTime: z.string().nonempty(),
})

export default ConsultationSchema
