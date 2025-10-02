/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 2nd 2025, 5:50:43 pm
 * ---------------------------------------------
 */

import React, { FC } from 'react'
import { cn } from '@/lib/utils'

type DividerProps = {
  className?: string
}

const Divider: FC<DividerProps> = ({ className }) => {
  return (
    <div className="self-stretch h-[0px] flex-col justify-start items-start gap-2.5 flex">
      <div
        className={cn(
          'self-stretch h-[0px] border-t border-[#e9ecef]',
          className,
        )}></div>
    </div>
  )
}

export default Divider
