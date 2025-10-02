/*
 * Created Date: June 19th 2025, 5:55:41 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 7th 2025, 5:20:00 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ISortPatientListButtonProps extends ISortByButtonProps {
  label: string
}

const SortPatientListButton: React.FC<ISortPatientListButtonProps> = ({
  label,
  value,
  onChange,
}: ISortPatientListButtonProps) => {
  const handleClick = () => {
    if (value === 'asc') {
      onChange('desc')
    } else {
      onChange('asc')
    }
  }

  return (
    <Button
      variant="plain"
      className="flex flex-row gap-1 w-fit h-10"
      onClick={handleClick}>
      <p className="bodysub-regular">{label}</p>
      {value === 'asc' ? <ArrowUp /> : <ArrowDown />}
    </Button>
  )
}

export default SortPatientListButton
