/*
 * Created Date: January 17th 2025, 9:09:01 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 31st 2025, 6:14:23 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'

import { ToggleGroup, ToggleGroupItem } from '../toggle-group'

type BadgeToggleGroupMultipleProps = {
  options: string[]
  value?: string[]
  onChange?: (_value: string[]) => void
}

const BadgeToggleGroupMultiple: FC<BadgeToggleGroupMultipleProps> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <ToggleGroup
      type={'multiple'}
      className="justify-start gap-4 flex-wrap"
      value={value}
      onValueChange={onChange}>
      {options.map(option => (
        <ToggleGroupItem
          key={option}
          value={option}
          className="custom-toggle-item">
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export default BadgeToggleGroupMultiple
