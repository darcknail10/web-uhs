/*
 * Created Date: January 17th 2025, 11:42:20 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 19th 2025, 5:57:48 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

const SortByPriceButton: FC<ISortByButtonProps> = ({ value, onChange }) => {
  const handleClick = () => {
    if (value === 'asc') {
      onChange('desc')
    } else {
      onChange('asc')
    }
  }

  return (
    <Button
      className="flex flex-row gap-1 w-auto h-10 body-regular text-textPrimary"
      variant="plain"
      onClick={handleClick}>
      <p className="body-regular">Sort by Price</p>
      {value === 'asc' ? <ArrowUp /> : <ArrowDown />}
    </Button>
  )
}

export default SortByPriceButton
