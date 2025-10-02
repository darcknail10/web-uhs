/*
 * Created Date: April 22nd 2025, 10:20:44 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 23rd 2025, 8:46:52 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Colors } from '@/fixtures/colors'

type DateTimePickerButtonProps = {
  placeholder?: string
  value?: string
  onClick: () => void
}

const DateTimePickerButton: React.FC<DateTimePickerButtonProps> = ({
  placeholder = 'Choose date and time',
  value,
  onClick,
}) => {
  return (
    <Button
      variant="plain"
      size="default"
      className="peer w-full px-3 py-2 body-regular bg-white border rounded-md normal-case mt-2 border-stroke"
      onClick={onClick}>
      {value ? (
        <p className="whitespace-pre text-left text-xs/4">{value}</p>
      ) : (
        <p className="truncate text-muted-foreground">{placeholder}</p>
      )}
      <CalendarIcon className="w-4 h-4" stroke={Colors.grey} />
    </Button>
  )
}

export default DateTimePickerButton
