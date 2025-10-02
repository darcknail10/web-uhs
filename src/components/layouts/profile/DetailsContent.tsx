/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Friday January 3rd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 1:36:52 pm
 * ---------------------------------------------
 */

import React from 'react'
import FormInput from '@/components/ui/input/FormInput'

const DetailsContent = () => {
  return (
    <div className="p-5 w-full bg-white rounded-lg flex-col justify-start items-start gap-4 inline-flex">
      <div className="grid grid-cols-3 gap-4 w-full mt-1 mb-4">
        <div className="col-span-1">
          <FormInput
            id="recordNo"
            label="Record No."
            value="1-22091-983-01"
            disabled
          />
        </div>
        <div className="col-span-1">
          <FormInput
            id="healthCardNo"
            label="Health Card No."
            value="998-092-002-109"
            disabled
          />
        </div>
        <div className="col-span-1">
          <FormInput
            id="patientName"
            label="Patient Name"
            value="Juan Dela Cruz"
            disabled
          />
        </div>
        <div className="col-span-1">
          <FormInput
            id="birthdate"
            label="Birthdate"
            value="01/01/2000"
            disabled
          />
        </div>
        <div className="col-span-1">
          <FormInput id="gender" label="Gender" value="Male" disabled />
        </div>
        <div className="col-span-1">
          <FormInput
            id="citizenship"
            label="Citizenship"
            value="Filipino"
            disabled
          />
        </div>
        <div className="col-span-1">
          <FormInput
            id="contactNo"
            label="Contact No."
            value="+6393 1234 1234"
            disabled
          />
        </div>
        <div className="col-span-2">
          <FormInput
            id="address"
            label="Address"
            value="J. Llorente Street Capitol Site, Cebu City"
            disabled
          />
        </div>
      </div>
    </div>
  )
}

export default DetailsContent
