/*
 * Created Date: June 20th 2025, 5:38:28 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 15th 2025, 2:47:49 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { Dispatch, ReactNode, SetStateAction, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DischargeDateFilterType } from '@/fixtures/doki'

interface IPatientDischargeDatesDropdownProps {
  selectedDay: string
  selectDay: Dispatch<SetStateAction<DischargeDateFilterType>>
  options: Option[]
  statusMap: Record<string, string>
}

const PatientDischargeDatesDropdown: React.FC<
  IPatientDischargeDatesDropdownProps
> = ({
  selectedDay,
  selectDay,
  options,
  statusMap,
}: IPatientDischargeDatesDropdownProps): ReactNode => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <DropdownMenu onOpenChange={(open: boolean) => setIsOpen(open)}>
      <DropdownMenuTrigger asChild className="capitalize h-[34px]">
        <Badge
          className="flex justify-between font-poppins-bold px-3 py-2 rounded-3xl text-primary bg-secondary hover:cursor-pointer w-48"
          variant="outline">
          <p>{statusMap[selectedDay]}</p>
          <div>{isOpen ? <ChevronUp /> : <ChevronDown />}</div>
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        {options.map((item: Option) => (
          <DropdownMenuItem
            key={item.label}
            onClick={() => selectDay(item.value as DischargeDateFilterType)}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default PatientDischargeDatesDropdown
