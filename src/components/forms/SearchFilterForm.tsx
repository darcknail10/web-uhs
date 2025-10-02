/*
 * Created Date: January 17th 2025, 8:07:26 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 24th 2025, 11:19:05 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC, useEffect, useState } from 'react'
import clsx from 'clsx'
import { getDoctorSpecializationsList } from '@/services/doctorService'

import SubmitButton from '../ui/button/SubmitButton'
import BadgeToggleGroupMultiple from '../ui/input/BadgeToggleGroupMultiple'
import BadgeToggleGroupSingle from '../ui/input/BadgeToggleGroupSingle'
import FormSelect from '../ui/input/FormSelect'

const allOption: Option = { value: 'All', label: 'All' }

const SearchFilterForm: FC<ISearchFilterFormProps> = ({
  filters,
  setFilters,
  closeModal,
}) => {
  const [departmentName, setDepartmentName] = useState<string>(
    filters.departmentName,
  )
  const [selectedSite, setSelectedSite] = useState<string>(filters.selectedSite)
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>(
    filters.selectedAvailability,
  )
  const [specializationOptions, setSpecializationOptions] = useState<Option[]>([
    allOption,
  ])

  useEffect(() => {
    const fetchData = async () => {
      const results: DoctorSpecializationResponseType[] =
        await getDoctorSpecializationsList()
      const options: Option[] = results.map(
        (item: DoctorSpecializationResponseType) => ({
          label: item.specializationDesc,
          value: item.specializationId,
        }),
      )
      setSpecializationOptions([allOption, ...options])
    }
    fetchData()
  }, [])

  const siteOptions = ['All', 'Mandaue', 'Medical Mall']
  const availabilityOptions = [
    'All',
    'Weekdays',
    'Weekends',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ]

  const handleClearFilters = () => {
    setDepartmentName('')
    setSelectedSite('')
    setSelectedAvailability([])
    setFilters({
      departmentName: '',
      selectedSite: '',
      selectedAvailability: [],
    })
  }

  const handleApplyFilters = () => {
    setFilters({
      departmentName,
      selectedSite,
      selectedAvailability,
    })
    closeModal?.()
  }

  const isDirty =
    departmentName !== '' ||
    selectedSite !== '' ||
    selectedAvailability.length > 0

  return (
    <div className="flex flex-col gap-9 py-2">
      <div className="flex flex-col gap-6">
        <h6 className="h6-semibold">Specialization</h6>
        <FormSelect
          id="specialization"
          placeholder="Choose Specialization"
          options={specializationOptions}
          value={departmentName}
          onChange={setDepartmentName}
        />
      </div>
      <div className="flex flex-col gap-6">
        <h6 className="h6-semibold">Site</h6>
        <BadgeToggleGroupSingle
          options={siteOptions}
          value={selectedSite}
          onChange={setSelectedSite}
        />
      </div>
      <div className="flex flex-col gap-6">
        <h6 className="h6-semibold">Availability</h6>
        <BadgeToggleGroupMultiple
          options={availabilityOptions}
          value={selectedAvailability}
          onChange={setSelectedAvailability}
        />
      </div>
      <div className="flex flex-row gap-2 pt-4">
        <SubmitButton
          variant="outline"
          disabled={!isDirty}
          className={clsx({ '!border-disabled !text-disabled': !isDirty })}
          onClick={handleClearFilters}>
          Clear Filters
        </SubmitButton>
        <SubmitButton
          disabled={!isDirty}
          className={clsx({ '!bg-disabled': !isDirty })}
          onClick={handleApplyFilters}>
          Apply Filters
        </SubmitButton>
      </div>
    </div>
  )
}

export default SearchFilterForm
