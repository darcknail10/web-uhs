/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 12:04:12 pm
 * ---------------------------------------------
 */

import React, { FC, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { GENDER_OPTIONS } from '@/utils/fixtures'
import ConsultationSchema from '@/validators/consultationSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import { Calendar } from '../ui/calendar'
import Divider from '../ui/custom/Divider'
import DatePicker from '../ui/input/DatePicker'
import FormInput from '../ui/input/FormInput'
import FormSelect from '../ui/input/FormSelect'

import ScheduleSelection from './AppointmentForm/ScheduleSelection'
import TimeSelection from './AppointmentForm/TimeSelection'

interface IConsultationFormProps {
  title: string
}

const ConsultationForm: FC<IConsultationFormProps> = ({ title }) => {
  const defaultValues = useMemo(
    () => ({
      specialization: '',
      doctorName: '',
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

  const { control } = useForm<ConsultationFormDataType>({
    defaultValues,
    resolver: zodResolver(ConsultationSchema),
  })

  // TODO: Replace with actual data
  const specializationOptions = [
    { label: 'Cardiology', value: 'Cardiology' },
    { label: 'Dermatology', value: 'Dermatology' },
    { label: 'Endocrinology', value: 'Endocrinology' },
    { label: 'Gastroenterology', value: 'Gastroenterology' },
    { label: 'Hematology', value: 'Hematology' },
    { label: 'Infectious Disease', value: 'Infectious Disease' },
    { label: 'Nephrology', value: 'Nephrology' },
    { label: 'Neurology', value: 'Neurology' },
    { label: 'Oncology', value: 'Oncology' },
    { label: 'Pulmonology', value: 'Pulmonology' },
    { label: 'Rheumatology', value: 'Rheumatology' },
    { label: 'Urology', value: 'Urology' },
  ]
  const doctorNameOptions = [
    { value: '12345', label: 'Dr. John Doe' },
    { value: '23456', label: 'Dr. Jane Doe' },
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
              name="specialization"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="specialization"
                    label="Specialization"
                    options={specializationOptions}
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
              name="doctorName"
              render={({ field: { onChange, value } }) => {
                return (
                  <FormSelect
                    id="doctorName"
                    label="Doctor's Name"
                    options={doctorNameOptions}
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

export default ConsultationForm
