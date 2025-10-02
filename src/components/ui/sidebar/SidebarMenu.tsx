/*
 * Created Date: January 15th 2025, 6:43:27 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 9th 2025, 4:43:42 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { getIcon } from '@/utils/icons'

interface ISidebarMenuProps {
  label: string
  isSelected?: boolean
  onClick?: VoidFunctionType
}

const SidebarMenu: React.FC<ISidebarMenuProps> = ({
  label,
  isSelected = false,
  onClick,
}: ISidebarMenuProps): ReactNode => (
  <div
    className={
      'flex flex-row gap-[5px] items-center h-[48px] px-6 py-3 hover:cursor-pointer'
    }
    onClick={onClick}>
    {getIcon(label, isSelected)}
    <p
      className={
        isSelected
          ? 'text-primary bodysub-bold'
          : 'text-secondary bodysub-regular'
      }>
      {label}
    </p>
  </div>
)

export default SidebarMenu
