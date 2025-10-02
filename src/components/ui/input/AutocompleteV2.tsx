import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import Image from 'next/image'
import { Command as CommandPrimitive } from 'cmdk'
import { debounce } from 'lodash'
import { Check, CircleAlert, Loader2 } from 'lucide-react'
import {
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { cn } from '@/lib/utils'
import NoSearchResultIcon from '@/public/icons/no-search-result.svg'
import { DEFAULT_PAGE_SIZE } from '@/utils/fixtures'

import { Label } from '../label'

interface IAutoCompleteProps {
  initialOptions: Option[]
  value: Option
  isLoading?: boolean
  disabled?: boolean
  placeholder?: string
  label?: string
  required?: boolean
  showError?: boolean
  error?: string
  hideLeftIcon?: boolean
  emptyMessage: string
  maxLength: number
  hiddenItems?: string[]
  onFetchOption?: (_keyword: string, pageSize: number) => Promise<Option[]>
  onSelectedValueChange?: (_value: Option) => void
  onConfirmValueChange?: (_value: Option) => Promise<boolean>
}

export interface AutoCompleteV2Handler {
  reset: () => void
}

const AutoCompleteV2 = forwardRef<AutoCompleteV2Handler, IAutoCompleteProps>(
  (
    {
      initialOptions,
      value,
      placeholder,
      emptyMessage,
      disabled,
      isLoading = false,
      label,
      required = false,
      showError,
      error,
      hideLeftIcon = false,
      maxLength,
      hiddenItems,
      onSelectedValueChange,
      onConfirmValueChange,
      onFetchOption,
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const listRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const isMouseDownInside = useRef(false)
    const selectedOptRef = useRef<Option>(value)
    const cachedInitialOptionsRef = useRef<Option[] | null>(null)

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [selectedOpt, setSelectedOpt] = useState<Option>(value)
    const [inputValue, setInputValue] = useState<string>(value?.label || '')
    const [isFetching, setIsFetching] = useState<boolean>(isLoading)
    const [options, setOptions] = useState<Option[]>([])
    const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE)

    const onFetchData = async (input?: string, pageSize?: number) => {
      const data = await onFetchOption?.(
        input ?? '',
        pageSize ?? DEFAULT_PAGE_SIZE,
      )
      setOptions(data ? [...data] : [...initialOptions])
    }

    const onLoadingFetch = async (input?: string, pageSize?: number) => {
      setIsFetching(true)
      try {
        await onFetchData(input, pageSize)
      } catch (error) {
        console.error(error)
      } finally {
        setIsFetching(false)
      }
    }

    /**
     * Debounced function to fetch options from API based on user input.
     * Delays the API call by 300ms to avoid excessive calls during fast typing.
     */
    const debouncedUpdate = useRef(
      debounce(async (input: string) => {
        setIsFetching(true)
        onLoadingFetch(input, pageSize)
      }, 500),
    ).current

    /**
     * Expose methods (e.g., reset) to parent component via ref.
     */
    useImperativeHandle(ref, () => ({
      reset: () => {
        const empty = { label: '', value: '' }
        setInputValue('')
        setSelectedOpt(empty)
        onSelectedValueChange?.(empty)
        selectedOptRef.current = empty
        cachedInitialOptionsRef.current = null
      },
    }))
    /**
     * Opens the dropdown when input is focused.
     */
    const onInputFocus = async () => {
      setIsOpen(true)
      setInputValue('')
    }

    /**
     * Handles user typing in input:
     * - Updates inputValue.
     * - Triggers debounced fetch call.
     */
    const onValueChange = (value: string) => {
      if (value.length <= maxLength) {
        setInputValue(value)
      }
      debouncedUpdate(value)
    }
    /**
     * Handles selection of an option:
     * - Optionally confirms selection with async callback.
     * - Updates selected value & closes dropdown.
     */
    const handleOptionSelect = async (selected: Option) => {
      if (onConfirmValueChange) {
        const confirmed = await onConfirmValueChange(selected)
        if (!confirmed) return
      }

      setInputValue(selected.label)
      setSelectedOpt(selected)
      onSelectedValueChange?.(selected)
      setIsOpen(false)

      selectedOptRef.current = selected
    }
    /**
     * Fetches more data when pageSize changes (infinite scroll trigger).
     */
    useEffect(() => {
      if (pageSize > DEFAULT_PAGE_SIZE) {
        onFetchData(inputValue, pageSize)
      }
    }, [pageSize])
    /**
     * Syncs `initialOptions` prop to local `options` state on prop change.
     *
     * - This keeps the dropdown list updated when the parent provides new options.
     * - Stores the first-ever initialOptions into `initOptRef` for reset purposes (on blur).
     * - Prevents overwriting `initOptRef` on subsequent updates to preserve the original initial state.
     */
    useEffect(() => {
      if (initialOptions.length) {
        if (cachedInitialOptionsRef.current === null) {
          cachedInitialOptionsRef.current = initialOptions
        }
        setOptions(initialOptions)
      }
    }, [initialOptions])
    /**
     * Cleanup debounce on component unmount.
     */
    useEffect(() => {
      return () => {
        debouncedUpdate.cancel()
      }
    }, [debouncedUpdate])
    /**
     * Handles infinite scrolling:
     * - Detects if scrolled to bottom of dropdown list.
     * - Increases pageSize to fetch more items.
     */
    useEffect(() => {
      const el = listRef.current
      if (!el) return

      const handleScroll = () => {
        const isScrollable = el.scrollHeight > el.clientHeight
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight

        if (isOpen && isScrollable && atBottom) {
          setPageSize(prev => prev + DEFAULT_PAGE_SIZE)
        }
      }

      el.addEventListener('scroll', handleScroll)
      return () => el.removeEventListener('scroll', handleScroll)
    }, [isOpen])
    /**
     * Closes dropdown when clicking outside the component.
     * Resets pageSize on close.
     */
    useEffect(() => {
      const handleMouse = (e: MouseEvent) => {
        const inside = containerRef.current?.contains(e.target as Node)
        if (e.type === 'mousedown') isMouseDownInside.current = !!inside
        if (e.type === 'mouseup' && !isMouseDownInside.current) {
          setIsOpen(false)
          setPageSize(DEFAULT_PAGE_SIZE)
          setInputValue(selectedOptRef.current.label)
          setSelectedOpt(selectedOptRef.current)
          setOptions(cachedInitialOptionsRef.current ?? [])
        }
      }

      document.addEventListener('mousedown', handleMouse)
      document.addEventListener('mouseup', handleMouse)
      return () => {
        document.removeEventListener('mousedown', handleMouse)
        document.removeEventListener('mouseup', handleMouse)
      }
    }, [])
    return (
      <div
        ref={containerRef}
        className={`${disabled ? 'pointer-events-none' : ''}`}>
        <Label className="form-label bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
          <p>
            <span>{label}</span>
            {required && <span className="text-red-500 pl-0.5">*</span>}
          </p>
        </Label>
        <CommandPrimitive shouldFilter={false}>
          <div>
            <CommandInput
              ref={inputRef}
              value={inputValue}
              onValueChange={onValueChange}
              onFocus={onInputFocus}
              onDropdown={onInputFocus}
              placeholder={placeholder}
              disabled={disabled || isLoading || isFetching}
              className="text-sm"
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
              <CommandList
                ref={listRef}
                className="rounded-lg ring-1 ring-slate-200">
                {isFetching && (
                  <CommandPrimitive.Loading>
                    <div className="p-2 flex align-center justify-center">
                      <Loader2 className="animate-spin" />
                    </div>
                  </CommandPrimitive.Loading>
                )}
                {options.length > 0 && !isFetching ? (
                  <CommandGroup>
                    {options
                      .filter(option => !hiddenItems?.includes(option.value))
                      .map((option, index) => {
                        const isSelected = selectedOpt?.value === option.value
                        return (
                          <CommandItem
                            key={`${option.value}-${index}`}
                            value={option.label}
                            onMouseDown={event => {
                              event.preventDefault()
                              event.stopPropagation()
                            }}
                            onSelect={() => handleOptionSelect(option)}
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
                {!isFetching && (
                  <CommandPrimitive.Empty className="select-none flex flex-col items-center justify-center rounded-sm px-2 py-3 text-center text-sm text-muted-foreground">
                    <Image
                      src={NoSearchResultIcon}
                      alt="No search result"
                      className="mx-auto"
                    />
                    <p className="font-bold">No Search Results</p>
                    <p>{emptyMessage}</p>
                  </CommandPrimitive.Empty>
                )}
              </CommandList>
            </div>
          </div>
        </CommandPrimitive>
      </div>
    )
  },
)

AutoCompleteV2.displayName = 'AutoCompleteV2'
export default AutoCompleteV2
