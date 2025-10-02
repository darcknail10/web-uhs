/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 12:04:17 pm
 * ---------------------------------------------
 */

import React, { FC, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Calendar } from '@/components/ui/calendar'
import Divider from '@/components/ui/custom/Divider'
import DatePicker from '@/components/ui/input/DatePicker'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import { GENDER_OPTIONS } from '@/utils/fixtures'
import AppointmentSchema from '@/validators/appointmentSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import ScheduleSelection from './AppointmentForm/ScheduleSelection'
import TimeSelection from './AppointmentForm/TimeSelection'

interface IServiceAppointmentFormProps {
  title: string
}

const ServiceAppointmentForm: FC<IServiceAppointmentFormProps> = ({
  title,
}) => {
  const defaultValues = useMemo(
    () => ({
      laboratoryType: '',
      patientType: '',
      patientName: '',
      birthdate: undefined,
      gender: '',
      nationality: '',
      contactNo: '',
      address: '',
      appointmentDate: undefined,
      appointmentTime: '',
    }),
    [],
  )

  const { control } = useForm<ServiceAppointmentFormDataType>({
    defaultValues,
    resolver: zodResolver(AppointmentSchema),
  })

  // TODO: Replace with actual data
  const laboratoryTypeOptions = [
    { value: 'RT-PCR', label: 'RT-PCR' },
    { value: 'Antigen', label: 'Antigen' },
    { value: 'Antibody', label: 'Antibody' },
  ]
  const patientTypeOptions = [
    { value: 'Outpatient', label: 'Outpatient' },
    { value: 'Inpatient', label: 'Inpatient' },
  ]
  const nationalityOptions = [
    { value: 'Philippines', label: 'Philippines' },
    { value: 'Japan', label: 'Japan' },
    { value: 'United States', label: 'United States' },
  ]

  return (
    <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
      <div className="w-full p-5 bg-white rounded-lg flex-col justify-start items-start gap-4 inline-flex">
        <div className="self-stretch justify-start items-center gap-2 inline-flex">
          <h4 className="text-[#152536]">{title}</h4>
        </div>
        <Divider />
        <div className="grid grid-cols-3 gap-4 w-full mt-1">
          <div className="col-span-1">
            <Controller
              control={control}
              name="laboratoryType"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="laboratoryType"
                    label="Laboratory Type"
                    options={laboratoryTypeOptions}
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="patientType"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="patientType"
                    label="Patient Type"
                    options={patientTypeOptions}
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="patientName"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormInput
                    id="patientName"
                    label="Patient Name"
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="birthdate"
              render={({ field: { onChange, value } }) => {
                return (
                  <DatePicker
                    id="birthdate"
                    placeholder="Date of Birth"
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="gender"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="gender"
                    label="Gender"
                    options={GENDER_OPTIONS}
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="nationality"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="nationality"
                    label="Nationality"
                    options={nationalityOptions}
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="contactNo"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormInput
                    id="contactNo"
                    label="Contact No."
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="address"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormInput
                    id="address"
                    label="Address"
                    value={value}
                    onChange={onChange}
                  />
                )
              }}
            />
          </div>
        </div>
      </div>
      <ScheduleSelection
        calendarController={
          <Controller
            control={control}
            name="appointmentDate"
            render={({ field: { onChange, value } }) => {
              return (
                <Calendar
                  as="calendar"
                  mode="single"
                  selected={value}
                  onSelect={onChange}
                />
              )
            }}
          />
        }
        timeController={
          <Controller
            control={control}
            name="appointmentTime"
            render={({ field: { onChange, value } }) => {
              return <TimeSelection value={value} onChange={onChange} />
            }}
          />
        }
      />
    </div>
  )
}

export default ServiceAppointmentForm
