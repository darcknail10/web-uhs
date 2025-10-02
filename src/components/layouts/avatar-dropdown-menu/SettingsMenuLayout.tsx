/*
 * Created Date: June 30th 2025, 10:34:15 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 30th 2025, 10:43:26 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { MouseEvent, ReactNode } from 'react'
import clsx from 'clsx'
import { ArrowLeft } from 'lucide-react'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'

interface ISettingsMenuLayoutProps {
  className?: string
  handleBackToMenu: (event: MouseEvent<HTMLDivElement>) => void
  children: ReactNode
}

const SettingsMenuLayout: React.FC<ISettingsMenuLayoutProps> = ({
  className,
  handleBackToMenu,
  children,
}: ISettingsMenuLayoutProps): ReactNode => (
  <div className={clsx('w-full', className)}>
    <DropdownMenuItem
      className="px-3 focus:bg-white focus:text-textPrimary"
      onClick={handleBackToMenu}>
      <div className="user-menu-top h-6 body-bold text-textPrimary">
        <ArrowLeft size={16} />
        Settings
      </div>
    </DropdownMenuItem>
    {children}
  </div>
)

export default SettingsMenuLayout
