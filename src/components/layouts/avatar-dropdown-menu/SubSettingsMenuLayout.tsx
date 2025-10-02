/*
 * Created Date: June 30th 2025, 10:44:28 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 30th 2025, 10:47:55 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { DropdownMenuLabel } from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'

interface ISubSettingsMenuLayoutProps {
  label: string
  icon: ReactNode
}

const SubSettingsMenuLayout: React.FC<ISubSettingsMenuLayoutProps> = ({
  label,
  icon,
}: ISubSettingsMenuLayoutProps): ReactNode => (
  <DropdownMenuLabel className="px-3 py-0">
    <div className="user-menu-top justify-between h-12">
      <Label className="body-bold text-textPrimary">{label}</Label>
      {icon}
    </div>
  </DropdownMenuLabel>
)

export default SubSettingsMenuLayout
