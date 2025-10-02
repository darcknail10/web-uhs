/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 8th 2025, 12:36:33 pm
 * ---------------------------------------------
 */

import React from 'react'
import { NextRouter, useRouter } from 'next/router'
import ConsultationForm from '@/components/forms/ConsultationForm'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'

const BookAppointmentScreen = () => {
  const router: NextRouter = useRouter()
  const { service } = router.query
  const formTitle = service
    ? `Doctor of ${service} Consultation Form`
    : 'Consultation Form'

  return (
    <main className="pb-10">
      <BackNavigationButton />
      <div className="flex flex-row items-center px-4 py-2.5">
        <h2 className="text-primary">Consultation Form</h2>
      </div>
      <ConsultationForm title={formTitle} />
    </main>
  )
}

export default BookAppointmentScreen
