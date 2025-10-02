/*
 * Created Date: January 10th 2025, 7:38:46 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 18th 2025, 10:41:31 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC, memo } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const ValidationItem: FC<IValidationItemProps> = ({
  text,
  isValid,
  shouldValidate,
}) => {
  const iconSize = 'h-3 w-3'

  return (
    <div className="flex gap-2 items-center w-full min-h-[20px]">
      <div
        className={cn(
          'w-4 h-4 flex items-center justify-center rounded-full border',
          shouldValidate
            ? isValid
              ? 'border-primary'
              : 'border-error'
            : 'border-muted-foreground',
        )}>
        {shouldValidate ? (
          isValid ? (
            <Check className={cn(iconSize, 'text-primary')} />
          ) : (
            <X className={cn(iconSize, 'text-error')} />
          )
        ) : (
          <Check className={cn(iconSize, 'text-muted-foreground')} />
        )}
      </div>
      <div
        className={cn(
          'bodysub-regular',
          shouldValidate
            ? isValid
              ? 'text-primary'
              : 'text-error'
            : 'text-muted-foreground',
        )}>
        {text}
      </div>
    </div>
  )
}

export default memo(ValidationItem)
