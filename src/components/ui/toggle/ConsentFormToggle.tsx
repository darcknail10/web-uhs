/*
 * Created Date: July 16th 2025, 3:35:53 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 16th 2025, 3:42:32 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, Ref, useEffect, useState } from 'react'
import clsx from 'clsx'
import { Switch } from '@/components/ui/switch'

interface IConsentFormToggleProps {
  label: string
  value: boolean
  ref?: Ref<HTMLButtonElement> | undefined
  labelClassName?: string
  onToggle: (checked: boolean) => void
}

const ConsentFormToggle: React.FC<IConsentFormToggleProps> = ({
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
    <div className="flex flex-row items-center gap-2">
      <Switch ref={ref} checked={isChecked} onCheckedChange={handleToggle} />
      <p
        className={clsx(
          { 'font-black  text-textSecondary': !labelClassName },
          labelClassName,
        )}>
        {label}
      </p>
    </div>
  )
}

export default ConsentFormToggle
