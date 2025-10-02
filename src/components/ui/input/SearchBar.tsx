import React, { FC, KeyboardEvent, memo, useState } from 'react'
import { Loader2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Colors } from '@/fixtures/colors'
import { cn } from '@/lib/utils'

interface ISearchBarProps {
  className?: string
  placeholder?: string
  onSearch?: (_value: string) => void
  defaultValue?: string
  containerClassName?: string
  isSearching?: boolean
}

const SearchBar: FC<ISearchBarProps> = ({
  className,
  placeholder = 'Search',
  onSearch,
  defaultValue,
  containerClassName,
  isSearching,
}) => {
  const [focus, setFocus] = useState<boolean>(false)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch?.(event.target.value)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
    }
  }

  return (
    <div
      className={cn(
        'flex flex-col text-base whitespace-nowrap min-w-[311px] bg-background rounded-full',
        containerClassName,
      )}>
      <form
        className={cn(
          `flex flex-col justify-center px-3 py-2 w-full rounded-full border border-solid bg-black bg-opacity-0 ${focus ? 'border-primary ring-1 ring-higlight2' : 'border-zinc-200'}`,
          className,
        )}>
        <div className="flex gap-3 justify-start items-center w-full">
          <label htmlFor="searchInput" className="sr-only">
            Search
          </label>
          {isSearching ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Search color={Colors.grey500} />
          )}
          <Input
            id="searchInput"
            type="search"
            placeholder={placeholder}
            onChange={handleChange}
            defaultValue={defaultValue}
            className="flex-1 shrink gap-1.5 p-0 self-stretch my-auto min-h-[24px] max-h-[24px] min-w-[240px] border-none ring-transparent focus:ring-0"
            aria-label="Search input"
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </form>
    </div>
  )
}

export default memo(SearchBar)
