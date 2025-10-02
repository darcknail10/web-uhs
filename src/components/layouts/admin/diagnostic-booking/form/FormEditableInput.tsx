import clsx from 'clsx'
import { Controller, FieldValues } from 'react-hook-form'
import FormInput from '@/components/ui/input/FormInput'
import { Label } from '@/components/ui/label'

const FormEditableInput = <T extends FieldValues>({
  label,
  control,
  name,
  className,
  required,
  maxLength,
}: ICommonFormComponentProps<T> & {
  maxLength: number
}) => {
  return (
    <div className={clsx('flex-1', className)}>
      <Label className="cxi-details-label">
        {label}
        {required && <span className="text-red-500 pl-0.5">*</span>}
      </Label>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value = '' } }) => (
          <FormInput
            id={name}
            value={value}
            onChange={onChange}
            maxLength={maxLength}
            className="h-[46px] mt-1"
          />
        )}
      />
    </div>
  )
}

export default FormEditableInput
