/*
 * Created Date: January 10th 2025, 7:41:36 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { FC } from 'react'

import ValidationItem from './ValidationItem'

const ValidationList: FC<IValidationListProps> = ({ items }) => {
  return (
    <div className="flex flex-col mt-1 space-y-0.5 w-full max-w-[319px]">
      {items.map((item, index) => (
        <ValidationItem key={index} {...item} />
      ))}
    </div>
  )
}

export default ValidationList
