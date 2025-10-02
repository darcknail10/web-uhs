/*
 * Created Date: March 10th 2025, 3:57:31 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { CheckIcon, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

interface FormSelectMultipleProps {
  id: string
  value?: string[]
  onChange: (value: string[]) => void
  options: { label: string; value: string }[]
  placeholder?: string
  searchPlaceholder?: string
  notFoundText?: string
  searchable?: boolean
  disabled?: boolean
}

const FormSelectMultiple = ({
  id,
  value = [],
  onChange,
  options = [],
  placeholder = 'Select',
  searchPlaceholder = 'Search',
  notFoundText = 'No item found',
  searchable = false,
  disabled = false,
}: FormSelectMultipleProps) => {
  const [open, setOpen] = useState<boolean>(false)
  const [selectedValue, setSelectedValue] = useState<string[]>(value)

  useEffect(() => {
    if (value !== selectedValue) {
      setSelectedValue(value || [])
    }
  }, [value])

  useEffect(() => {
    if (value !== selectedValue) {
      onChange(selectedValue)
    }
  }, [selectedValue])

  const handleSetValue = (val: string) => {
    if (selectedValue.includes(val)) {
      selectedValue.splice(selectedValue.indexOf(val), 1)
      setSelectedValue(selectedValue.filter(item => item !== val))
    } else {
      setSelectedValue(prevValue => [...prevValue, val])
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="plain"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={clsx(
            'peer w-full justify-between px-3 py-2 body-regular bg-white border rounded-md normal-case mt-2 placeholder:text-muted-foreground',
            {
              'border-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-higlight2 ring-offset-0 ring-1 ring-higlight2 focus:ring-offset-0':
                open,
              'border-gray-300': !open,
              'text-formInput ': value,
              'text-muted-foreground': !value,
            },
          )}>
          <div className="flex gap-2 justify-start">
            {selectedValue?.length ? (
              <p>
                {selectedValue.length === 1
                  ? options.find(option => option.value === selectedValue[0])
                      ?.label
                  : `${options.find(option => option.value === selectedValue[0])?.label}, +...`}
              </p>
            ) : (
              <p className="text-muted-foreground truncate">{placeholder}</p>
            )}
          </div>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="min-w-full p-0 outline-0">
        <Command>
          {searchable && <CommandInput placeholder={searchPlaceholder} />}
          <CommandEmpty>{notFoundText}</CommandEmpty>
          <CommandGroup>
            <CommandList>
              {options.map(options => (
                <CommandItem
                  key={options.value}
                  value={options.value}
                  onSelect={() => {
                    handleSetValue(options.value)
                  }}>
                  {options.label}
                  <CheckIcon
                    strokeWidth={3}
                    className={cn(
                      'ml-auto h-4 w-4 text-primaryIcon',
                      selectedValue.includes(options.value)
                        ? 'opacity-100'
                        : 'opacity-0',
                    )}
                  />
                </CommandItem>
              ))}
            </CommandList>
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export default FormSelectMultiple
