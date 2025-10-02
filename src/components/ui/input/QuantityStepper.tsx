/*
 * Created Date: February 3rd 2025, 8:56:04 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useMemo } from 'react'
import clsx from 'clsx'
import { CircleAlert, MinusIcon, PlusIcon } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import { COLOR_CODE } from '@/utils/fixtures'
import { QuantityStepperSchema } from '@/validators/quantityStepperSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button, ButtonProps } from '../button'

import FormInput from './FormInput'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  step?: number
  collapsable?: boolean
  incrementButtonVariant?: ButtonProps['variant']
  decrementButtonVariant?: ButtonProps['variant']
  minValue?: number
  maxValue?: number
  loading?: boolean
  isEditable?: boolean
  maxInputLength?: number
  onValidityChange?: (isValid: boolean) => void
}

type ConditionalProps<T, K extends keyof T> = T & {
  [P in K]-?: NonNullable<T[P]>
}

type EnhancedQuantityStepperProps =
  QuantityStepperProps['isEditable'] extends true
    ? ConditionalProps<
        QuantityStepperProps,
        'maxValue' | 'maxInputLength' | 'onValidityChange'
      >
    : QuantityStepperProps

const QuantityStepper: React.FC<EnhancedQuantityStepperProps> = ({
  value,
  onChange,
  step = 1,
  collapsable,
  incrementButtonVariant = 'default',
  decrementButtonVariant = 'ghost',
  minValue = 0,
  maxValue,
  loading = false,
  isEditable = false,
  maxInputLength = 3, // max digits for manual input
  onValidityChange,
}) => {
  const defaultValues = useMemo(
    () => ({
      stepperInput: value ?? 0,
    }),
    [],
  )

  const {
    control,
    formState: { errors, isValid },
    getValues,
    setValue,
  } = useForm<QuantityStepperFormDataType>({
    defaultValues,
    resolver: isEditable
      ? zodResolver(QuantityStepperSchema(minValue, maxValue))
      : undefined,
    mode: isEditable ? 'onChange' : undefined,
    reValidateMode: 'onChange',
  })

  const increment = (event: React.MouseEvent) => {
    event.stopPropagation()
    if (isEditable) {
      const newValue = getValues('stepperInput') + step
      setValue('stepperInput', newValue, { shouldValidate: true })
      onChange(newValue)
    } else {
      onChange(value + step)
    }
  }

  const decrement = (event: React.MouseEvent) => {
    event.stopPropagation()
    if (isEditable) {
      const currentValue = getValues('stepperInput')
      const newValue = currentValue > step ? currentValue - step : 0
      setValue('stepperInput', newValue, { shouldValidate: true })
      onChange(newValue)
    } else {
      onChange(value > step ? value - step : 0)
    }
  }

  const handleManualInputChange = (value: number) => {
    onChange(value)
  }

  useEffect(() => {
    if (isEditable) {
      onValidityChange?.(isValid)
    }
  }, [isValid])

  return (
    <div className="flex flex-col">
      <div
        className={clsx(
          'flex justify-center items-center gap-2 border border-stroke rounded-md max-w-fit',
          {
            '!border-error-500': errors.stepperInput?.message,
          },
        )}>
        {(!collapsable || value > 0) && (
          <>
            <Button
              variant={decrementButtonVariant}
              size="icon"
              disabled={
                value <= minValue ||
                loading ||
                (isEditable && getValues('stepperInput') <= minValue)
              }
              onClick={decrement}>
              <MinusIcon size={23} />
            </Button>
            {isEditable ? (
              <Controller
                control={control}
                name="stepperInput"
                render={({ field: { onChange, value, onBlur } }) => (
                  <FormInput
                    id="stepperInput"
                    label=""
                    className="min-w-[30px] max-w-[50px] px-0 text-center border-0 !outline-none !bg-transparent hover:!bg-transparent focus-visible:!bg-transparent focus-visible:ring-0"
                    isFloatingLabel={false}
                    value={value}
                    onBlur={onBlur}
                    onChange={value => {
                      const newValue = value.replace(/[^0-9]/g, '')
                      onChange(Number(newValue))
                      handleManualInputChange(Number(newValue))
                    }}
                    maxLength={maxInputLength}
                  />
                )}
              />
            ) : (
              <span className="w-[30px] text-center block">{value}</span>
            )}
          </>
        )}
        <Button
          variant={incrementButtonVariant}
          size="icon"
          disabled={
            loading ||
            (maxValue !== undefined && value >= maxValue) ||
            (isEditable &&
              maxValue !== undefined &&
              getValues('stepperInput') >= maxValue)
          }
          onClick={increment}>
          <PlusIcon size={23} />
        </Button>
      </div>

      {errors.stepperInput?.message && (
        <div className="flex flex-row gap-1.5 text-error-500 text-xs mt-2">
          <CircleAlert size={16} fill="white" stroke={COLOR_CODE.ERROR_500} />
          <p className="text-left">{errors.stepperInput?.message}</p>
        </div>
      )}
    </div>
  )
}

export default QuantityStepper
