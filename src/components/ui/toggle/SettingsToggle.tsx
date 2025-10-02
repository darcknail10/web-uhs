/*
 * Created Date: June 30th 2025, 11:22:14 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 30th 2025, 1:33:23 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, Ref, useEffect, useState } from 'react'
import clsx from 'clsx'
import { Switch } from '@/components/ui/switch'

interface ISettingsToggleProps {
  label: string
  value: boolean
  ref?: Ref<HTMLButtonElement> | undefined
  labelClassName?: string
  onToggle: (checked: boolean) => void
}

const SettingsToggle: React.FC<ISettingsToggleProps> = ({
  label,
  value,
  onToggle,
  ref,
  labelClassName,
}): ReactNode => {
  const [isChecked, setIsChecked] = useState<boolean>(value)

  useEffect(() => {
    setIsChecked(value)
  }, [value])

  const handleToggle = (checked: boolean) => {
    setIsChecked(checked)
    onToggle(checked)
  }

  return (
    <div className="flex gap-3 justify-between">
      <p
        className={clsx(
          'text-gray-700',
          { 'font-normal text-sm': !labelClassName },
          labelClassName,
        )}>
        {label}
      </p>
      <Switch ref={ref} checked={isChecked} onCheckedChange={handleToggle} />
    </div>
  )
}

export default SettingsToggle
