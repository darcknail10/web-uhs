/*
 * Created Date: February 24th 2025, 2:24:25 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 24th 2025, 2:13:40 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

/* Sprint: 8
 * Change Log 07/05/2025:
 * - Fixes: Prevents dropdown from automatically closing when clicking on the scrollbar
 * - Change: Use mousedown and mouseup instead of onBlur to manage loss-focus state
 * - Fixes: Prevents input value from resetting when refocusing after interacting with dropdown scrollbar.
 */
import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { Check, CircleAlert } from 'lucide-react'
import {
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

import { Label } from '../label'

interface IAutoCompleteProps {
  options: Option[]
  emptyMessage: string
  value?: Option
  setValue: (_value: Option) => void
  onValueChange?: (_value: Option) => void
  isLoading?: boolean
  disabled?: boolean
  placeholder?: string
  label?: string
  required?: boolean
  onDropdown?: DropdownPropsDataType
  showError?: boolean
  error?: string
  defaultValue?: Option
  hideLeftIcon?: boolean
  isResetValue?: boolean | null
  onReset?: (_value: Option) => void
  resetValue?: Option
}

const AutoComplete: React.FC<IAutoCompleteProps> = ({
  options,
  placeholder,
  emptyMessage,
  value,
  setValue,
  onValueChange,
  disabled,
  isLoading = false,
  label,
  required = false,
  onDropdown,
  showError,
  error,
  defaultValue,
  hideLeftIcon = false,
  isResetValue = false,
  resetValue,
  onReset,
}: IAutoCompleteProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isMouseDownInside = useRef(false)

  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [selected, setSelected] = useState<Option>(value as Option)
  const [inputValue, setInputValue] = useState<string>(value?.label || '')

  useEffect(() => {
    if (defaultValue?.value && defaultValue?.label) {
      setInputValue(defaultValue.label)
      setSelected(defaultValue)
    }
  }, [defaultValue])

  useEffect(() => {
    if (isResetValue && onReset && resetValue) {
      setInputValue(resetValue.label)
      onReset(resetValue)
      setSelected(resetValue)
    }
  }, [isResetValue, onReset])

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        containerRef.current.contains(event.target as Node)
      ) {
        isMouseDownInside.current = true
      } else {
        isMouseDownInside.current = false
      }
    }

    const handleMouseUp = () => {
      if (!isMouseDownInside.current) {
        setIsOpen(false)
        setInputValue(selected?.label)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [selected])
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const input = inputRef.current
      if (!input) {
        return
      }

      // Keep the options displayed when the user is typing
      if (!isOpen) {
        setIsOpen(true)
      }

      // This is not a default behaviour of the <input /> field
      if (event.key === 'Enter' && input.value !== '') {
        const optionToSelect = options.find(
          option => option.label === input.value,
        )
        if (optionToSelect) {
          setSelected(optionToSelect)
          setValue(optionToSelect)
          onValueChange?.(optionToSelect)
        }
      }

      if (event.key === 'Escape') {
        input.blur()
      }
    },
    [isOpen, options, onValueChange],
  )

  const handleSelectOption = useCallback(
    (selectedOption: Option) => {
      setInputValue(selectedOption.label)

      setSelected(selectedOption)
      setValue(selectedOption)
      onValueChange?.(selectedOption)

      // This is a hack to prevent the input from being focused after the user selects an option
      // We can call this hack: "The next tick"
      setTimeout(() => {
        inputRef?.current?.blur()
      }, 0)
    },
    [onValueChange],
  )

  const filteredOptions: Option[] = options.filter(option =>
    option.label.toLowerCase().includes((inputValue ?? '').toLowerCase()),
  )

  return (
    <div ref={containerRef}>
      <Label className="form-label bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
        <p>
          <span>{label}</span>
          {required && <span className="text-red-500 pl-0.5">*</span>}
        </p>
      </Label>
      <CommandPrimitive onKeyDown={handleKeyDown}>
        <div>
          <CommandInput
            ref={inputRef}
            value={inputValue}
            onValueChange={isLoading ? undefined : setInputValue}
            onFocus={() => {
              setInputValue('')
              setIsOpen(true)
            }}
            placeholder={placeholder}
            disabled={disabled || isLoading}
            className="text-sm"
            onDropdown={onDropdown}
            hasError={showError}
            hideLeftIcon={hideLeftIcon}
          />
          {error && showError ? (
            <div className="flex gap-1.5 text-error text-xs mt-2">
              <CircleAlert size={16} />
              {error}
            </div>
          ) : null}
        </div>
        <div className="relative mt-1">
          <div
            className={cn(
              'animate-in fade-in-0 zoom-in-95 absolute top-0 z-10 w-full rounded-xl bg-white outline-none',
              isOpen ? 'block' : 'hidden',
            )}>
            <CommandList className="rounded-lg ring-1 ring-slate-200">
              {isLoading ? (
                <CommandPrimitive.Loading>
                  <div className="p-1">
                    <Skeleton className="h-8 w-full" />
                  </div>
                </CommandPrimitive.Loading>
              ) : null}
              {filteredOptions.length > 0 && !isLoading ? (
                <CommandGroup>
                  {filteredOptions.map((option, index) => {
                    const isSelected = selected?.value === option.value
                    return (
                      <CommandItem
                        key={`${option.value}-${index}`}
                        value={option.label}
                        onMouseDown={event => {
                          event.preventDefault()
                          event.stopPropagation()
                        }}
                        onSelect={() => handleSelectOption(option)}
                        className={cn(
                          'flex w-full items-center gap-2',
                          !isSelected ? 'pl-8' : null,
                        )}>
                        {isSelected ? <Check className="w-4" /> : null}
                        {option.label}
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              ) : null}
              {!isLoading ? (
                <CommandPrimitive.Empty className="select-none rounded-sm px-2 py-3 text-center text-sm">
                  {emptyMessage}
                </CommandPrimitive.Empty>
              ) : null}
            </CommandList>
          </div>
        </div>
      </CommandPrimitive>
    </div>
  )
}

export default AutoComplete
