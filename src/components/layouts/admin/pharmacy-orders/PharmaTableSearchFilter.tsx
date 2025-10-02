/*
 * Created Date: March 9th 2025, 12:19:01 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import FormSelectMultiple from '@/components/ui/input/FormSelectMultiple'
import { Label } from '@/components/ui/label'
import { ADMIN_SEARCH_PLACEHOLDER } from '@/utils/fixtures'
import { AdminPharmaTableSearchFilterFormSchema } from '@/validators/adminPharmacyOrderSchema'
import { zodResolver } from '@hookform/resolvers/zod'

interface PharmaTableSearchFilterProps {
  siteOptions: FormSelectMultipleOptionsProps[]
  statusOptions: FormSelectOptionsProps[]
  loading?: boolean
  onSearch: (values: AdminDxTableSearchFilterForm) => void
}

const PharmaTableSearchFilter: FC<PharmaTableSearchFilterProps> = ({
  siteOptions,
  statusOptions,
  loading = false,
  onSearch,
}) => {
  const defaultValues = useMemo(
    () => ({
      requestNo: '',
      patientName: '',
      site: [],
      department: [],
      status: '',
    }),
    [],
  )

  const {
    control,
    formState: { isDirty, isSubmitting, isValid, errors },
    getValues,
    reset,
    handleSubmit,
  } = useForm<AdminDxTableSearchFilterForm>({
    defaultValues,
    resolver: zodResolver(AdminPharmaTableSearchFilterFormSchema),
  })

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
          <Label className="cxi-details-label">Request #</Label>
          <Controller
            control={control}
            name="requestNo"
            render={({ field: { onChange, value, onBlur } }) => (
              <FormInput
                id="requestNo"
                label=""
                placeholder={ADMIN_SEARCH_PLACEHOLDER.REQUEST_NO}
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
          <Label className="cxi-details-label">Patient Name</Label>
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
          <Label className="cxi-details-label">Site</Label>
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
          <Label className="cxi-details-label">Status</Label>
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
        <div className="flex-1 flex gap-x-2">
          <Button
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

export default PharmaTableSearchFilter
