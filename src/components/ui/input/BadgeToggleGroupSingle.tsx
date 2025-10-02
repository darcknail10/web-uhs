/*
 * Created Date: January 17th 2025, 8:24:40 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 17th 2025, 9:07:44 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'

import { ToggleGroup, ToggleGroupItem } from '../toggle-group'

type BadgeToggleGroupSingleProps = {
  options: string[]
  value?: string
  onChange?: (_value: string) => void
}

const BadgeToggleGroupSingle: FC<BadgeToggleGroupSingleProps> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <ToggleGroup
      type={'single'}
      className="justify-start gap-4 flex-wrap"
      value={value}
      onValueChange={onChange}>
      {options.map(option => (
        <ToggleGroupItem
          key={option}
          value={option.toLowerCase()}
          className="custom-toggle-item">
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export default BadgeToggleGroupSingle
