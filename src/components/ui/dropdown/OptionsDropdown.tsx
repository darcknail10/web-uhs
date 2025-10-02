/*
 * Created Date: June 20th 2025, 5:38:28 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 12:50:21 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { Dispatch, ReactNode, SetStateAction, useState } from 'react'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DischargeDateFilterType } from '@/fixtures/doki'

interface IPatientStatusDropdownProps {
  labelPrefix?: string
  selectedOption: string
  selectOption: Dispatch<SetStateAction<string | DischargeDateFilterType>>
  options: Option[]
  statusMap: Record<string, string>
  withLine?: boolean
  width?: number
}

const PatientStatusDropdown: React.FC<IPatientStatusDropdownProps> = ({
  labelPrefix,
  selectedOption,
  selectOption,
  options,
  statusMap,
  withLine = false,
}: IPatientStatusDropdownProps): ReactNode => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <DropdownMenu onOpenChange={(open: boolean) => setIsOpen(open)}>
      <DropdownMenuTrigger asChild className="capitalize h-[34px]">
        <Badge
          className="flex justify-between font-poppins-bold px-3 py-2 rounded-3xl text-primary bg-secondary hover:cursor-pointer w-48"
          variant="outline">
          <p>{`${labelPrefix ? `${labelPrefix}: ` : ''}${statusMap[selectedOption]}`}</p>
          <div>{isOpen ? <ChevronUp /> : <ChevronDown />}</div>
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        {options.map((item: Option, index: number) => (
          <DropdownMenuItem
            key={item.label}
            onClick={() => selectOption(item.value)}
            className={clsx({
              'border-b border-stroke':
                withLine && index !== options.length - 1,
            })}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default PatientStatusDropdown
