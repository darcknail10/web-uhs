import { forwardRef, useImperativeHandle, useRef } from 'react'
import clsx from 'clsx'
import { Controller, FieldValues } from 'react-hook-form'
import AutoCompleteV2, {
  AutoCompleteV2Handler,
} from '@/components/ui/input/AutocompleteV2'
import { Label } from '@/components/ui/label'

interface IFormDropdownSelector<T extends FieldValues>
  extends ICommonFormComponentProps<T> {
  initialOptions?: Option[]
  onConfirmValueChange?: (_value: Option) => Promise<boolean>
  onFetchOption?: (_keyword: string, pageSize: number) => Promise<Option[]>
  isLoading?: boolean
  placeholder?: string
  maxLength: number
  disabled?: boolean
  hiddenItems?: string[]
}

const FormDropdownSelector = forwardRef(
  <T extends FieldValues>(
    {
      initialOptions,
      label,
      onConfirmValueChange,
      name,
      control,
      trigger,
      required,
      className,
      isLoading,
      placeholder,
      maxLength,
      disabled,
      onFetchOption,
      hiddenItems,
    }: IFormDropdownSelector<T>,
    ref: React.Ref<AutoCompleteV2Handler>,
  ) => {
    const acRef = useRef<AutoCompleteV2Handler>(null)

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          acRef.current?.reset()
        },
      }),
      [],
    )

    return (
      <div className={clsx('flex-1', className)}>
        <Label className="cxi-details-label">
          {label}
          {required && <span className="text-red-500 pl-0.5">*</span>}
        </Label>
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange } }) => {
            const handleChange = (newValue: Option) => {
              onChange(newValue)
              if (newValue) trigger?.(name)
            }

            return (
              <AutoCompleteV2
                ref={acRef}
                hideLeftIcon
                placeholder={placeholder}
                maxLength={maxLength}
                disabled={disabled || isLoading}
                initialOptions={initialOptions ?? []}
                value={{ label: '', value: '' }}
                hiddenItems={hiddenItems}
                onFetchOption={onFetchOption}
                onSelectedValueChange={handleChange}
                onConfirmValueChange={onConfirmValueChange}
                isLoading={isLoading}
                emptyMessage="Oops! No results found. Try adjusting your search or exploring other options."
              />
            )
          }}
        />
      </div>
    )
  },
)
FormDropdownSelector.displayName = 'FormDropdownSelector'
export default FormDropdownSelector
