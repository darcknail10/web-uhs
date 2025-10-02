/*
 * Created Date: January 13th 2025, 11:26:08 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 15th 2025, 4:35:26 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckedState } from '@radix-ui/react-checkbox'

interface IOTPCheckboxProps {
  id: string
  label: string
  value: boolean
  onChange: (checked: CheckedState) => void
}

const OTPCheckbox: React.FC<IOTPCheckboxProps> = ({
  id,
  label,
  value,
  onChange,
}: IOTPCheckboxProps): ReactNode => (
  <div className="flex flex-row gap-4 items-center border-2 border-primary rounded-lg p-4 font-poppins-bold">
    <Checkbox
      id={id}
      className="border-2 border-primary w-5 h-5"
      checked={value}
      onCheckedChange={onChange}
    />
    <label className="text-primary">{label}</label>
  </div>
)

export default OTPCheckbox
