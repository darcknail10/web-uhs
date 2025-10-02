/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 2nd 2025, 5:24:23 pm
 * ---------------------------------------------
 */

import { z, ZodType } from 'zod'

const AppointmentSchema: ZodType<ServiceAppointmentFormDataType> = z.object({
  laboratoryType: z.string().nonempty(),
  patientType: z.string().nonempty(),
  patientName: z.string().nonempty(),
  birthdate: z.date(),
  gender: z.string().nonempty(),
  nationality: z.string().nonempty(),
  contactNo: z.string().nonempty(),
  address: z.string().nonempty(),
  appointmentDate: z.date(),
  appointmentTime: z.string().nonempty(),
})

export default AppointmentSchema
