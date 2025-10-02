import clsx from 'clsx'
import { Controller, FieldValues } from 'react-hook-form'
import { Label } from '@/components/ui/label'

const FormNonEditableInput = <T extends FieldValues>({
  label,
  name,
  control,
  className,
  required,
}: ICommonFormComponentProps<T>) => {
  return (
    <div className={clsx('flex-1', className)}>
      <Label className="cxi-details-label">
        {label}
        <p>{required && <span className="text-red-500 pl-0.5">*</span>}</p>
      </Label>
      <Controller
        control={control}
        name={name}
        render={({ field: { value } }) => (
          <div className="mt-2 text-sm text-gray-900">{value || '-'}</div>
        )}
      />
    </div>
  )
}

export default FormNonEditableInput
