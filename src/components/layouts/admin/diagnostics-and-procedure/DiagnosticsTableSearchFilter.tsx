/*
 * Created Date: March 9th 2025, 12:19:01 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import FormSelectMultiple from '@/components/ui/input/FormSelectMultiple'
import { Label } from '@/components/ui/label'
import { ADMIN_SEARCH_PLACEHOLDER } from '@/utils/fixtures'
import { AdminDxTableSearchFilterFormSchema } from '@/validators/adminDxProceduresSchema'
import { zodResolver } from '@hookform/resolvers/zod'

interface DiagnosticsTableSearchFilterProps {
  siteOptions: FormSelectMultipleOptionsProps[]
  departmentOptions: FormSelectMultipleOptionsProps[]
  statusOptions: FormSelectOptionsProps[]
  createdByOptions: FormSelectCreatedByOptionsProps[]
  loading?: boolean
  onSearch: (values: AdminDxTableSearchFilterForm) => void
  onSiteChange: (selectedSite: string[]) => void
}

const DiagnosticsTableSearchFilter: FC<DiagnosticsTableSearchFilterProps> = ({
  siteOptions,
  departmentOptions,
  statusOptions,
  createdByOptions,
  loading = false,
  onSiteChange,
  onSearch,
}) => {
  const defaultValues = useMemo(
    () => ({
      requestNo: '',
      patientName: '',
      site: [],
      department: [],
      status: '',
      createdBy: '',
    }),
    [],
  )

  const {
    control,
    formState: { isDirty, isSubmitting, isValid, errors },
    getValues,
    watch,
    reset,
    handleSubmit,
  } = useForm<AdminDxTableSearchFilterForm>({
    defaultValues,
    resolver: zodResolver(AdminDxTableSearchFilterFormSchema),
  })

  useEffect(() => {
    onSiteChange(getValues('site'))
  }, [watch('site')])

  const handleApplyFilter = (formValues: AdminDxTableSearchFilterForm) => {
    onSearch({ ...formValues })
  }

  const handleClearFilter = () => {
    reset()
    onSearch(getValues())
  }

  return (
    <form onSubmit={handleSubmit(handleApplyFilter)}>
      <div className="flex flex-row items-end gap-x-3">
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">
            Request #
          </Label>
          <Controller
            control={control}
            name="requestNo"
            render={({ field: { onChange, value, onBlur } }) => (
              <FormInput
                id="requestNo"
                label=""
                placeholder="Enter #"
                className="mt-2"
                isFloatingLabel={false}
                value={value}
                disabled={loading}
                onChange={(inputValue: string) =>
                  onChange(inputValue.replace(/[^a-zA-Z0-9]/g, ''))
                }
                onBlur={onBlur}
                maxLength={12}
                error={errors?.requestNo?.message}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">
            Patient Name
          </Label>
          <Controller
            control={control}
            name="patientName"
            render={({ field: { onChange, value, onBlur } }) => (
              <FormInput
                id="patientName"
                label=""
                placeholder={ADMIN_SEARCH_PLACEHOLDER.PATIENT_NAME}
                className="mt-2"
                isFloatingLabel={false}
                value={value}
                disabled={loading}
                onChange={onChange}
                onBlur={onBlur}
                maxLength={100}
                error={errors?.patientName?.message}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">Site</Label>
          <Controller
            control={control}
            name="site"
            render={({ field: { onChange, value } }) => (
              <FormSelectMultiple
                id="site"
                placeholder="Select site"
                value={value ?? []}
                disabled={loading}
                options={siteOptions}
                onChange={onChange}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">Status</Label>
          <Controller
            control={control}
            name="status"
            render={({ field: { onChange, value } }) => (
              <FormSelect
                id="status"
                label=""
                placeholder="Select status"
                isFloatingLabel={false}
                options={statusOptions}
                value={value ?? ''}
                isDisabled={loading}
                onChange={onChange}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">
            Department
          </Label>
          <Controller
            control={control}
            name="department"
            render={({ field: { onChange, value } }) => (
              <FormSelectMultiple
                id="department"
                placeholder="Select department"
                value={value ?? []}
                disabled={loading}
                options={departmentOptions}
                onChange={onChange}
              />
            )}
          />
        </div>
        <div className="flex-1">
          <Label className="text-xs font-bold text-textPrimary">
            Booked By
          </Label>
          <Controller
            control={control}
            name="createdBy"
            render={({ field: { onChange, value } }) => (
              <FormSelect
                id="createdBy"
                label=""
                placeholder="Select"
                isFloatingLabel={false}
                options={createdByOptions}
                value={value ?? ''}
                isDisabled={loading}
                onChange={onChange}
                error={errors?.createdBy?.message}
              />
            )}
          />
        </div>
        <div className="flex-1 flex gap-x-2">
          <Button
            type="button"
            variant="outline"
            size="full"
            className="h6-bold rounded-xl max-w-fit"
            disabled={!isDirty || loading}
            onClick={handleClearFilter}>
            Clear
          </Button>
          <SubmitButton
            variant="default"
            size="full"
            className="h6-bold rounded-xl"
            disabled={!isValid || isSubmitting || !isDirty || loading}>
            Search
          </SubmitButton>
        </div>
      </div>
    </form>
  )
}

export default DiagnosticsTableSearchFilter
