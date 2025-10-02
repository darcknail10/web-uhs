/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 8th 2025, 11:43:00 am
 * ---------------------------------------------
 */

import React from 'react'
import { NextRouter, useRouter } from 'next/router'
import ServiceAppointmentForm from '@/components/forms/ServiceAppointmentForm'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'

const BookAppointmentScreen = () => {
  const router: NextRouter = useRouter()
  const { service } = router.query
  const formTitle = service ? `${service} Appointment Form` : 'Appointment Form'

  return (
    <main className="pb-10">
      <BackNavigationButton />
      <div className="flex flex-row items-center px-4 py-2.5">
        <h2 className="text-primary">Appointment Form</h2>
      </div>
      <ServiceAppointmentForm title={formTitle} />
    </main>
  )
}

export default BookAppointmentScreen
