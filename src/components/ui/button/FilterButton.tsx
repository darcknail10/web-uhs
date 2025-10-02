/*
 * Created Date: January 17th 2025, 11:10:47 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import Image from 'next/image'
import { Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import FilterIconFilled from '@/public/icons/filter-filled.svg'
import { COLOR_CODE } from '@/utils/fixtures'

interface IFilterButtonProps {
  onClick?: VoidFunctionType
  hasFilters?: boolean
}

const FilterButton: React.FC<IFilterButtonProps> = ({
  onClick,
  hasFilters,
}: IFilterButtonProps) => (
  <Button
    className="flex flex-col w-[45px] h-[56px] p-2"
    variant="plain"
    onClick={onClick}>
    {hasFilters ? (
      <Image src={FilterIconFilled} alt="Filter" />
    ) : (
      <Filter color={COLOR_CODE.CHONG_HUA_GREEN} />
    )}
    Filter
  </Button>
)

export default FilterButton
