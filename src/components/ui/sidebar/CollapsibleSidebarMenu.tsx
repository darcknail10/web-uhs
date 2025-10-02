/*
 * Created Date: July 9th 2025, 4:27:52 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 3:46:07 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SidebarMenu from '@/components/ui/sidebar/SidebarMenu'
import { Colors } from '@/fixtures/colors'
import {
  DOCTOR_SIDEBAR_MORE_MENU_OPTIONS,
  DOCTOR_SIDEBAR_OPTION,
  PHIC_SEARCH_URL,
} from '@/fixtures/doki'

interface ICollapsibleSidebarMenuProps {
  selectedMenu: string | null
}

const CollapsibleSidebarMenu: React.FC<ICollapsibleSidebarMenuProps> = ({
  selectedMenu,
}): ReactNode => {
  const router: NextRouter = useRouter()

  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)

  const handleCollapseClick = () => {
    setIsCollapsed(!isCollapsed)
  }

  const redirectToPHICSite = () => {
    window.open(PHIC_SEARCH_URL, '_blank', 'noreferrer')
  }

  return (
    <div>
      <Button
        variant="plain"
        className="flex justify-between items-center pl-0 pr-6 w-full"
        onClick={handleCollapseClick}>
        <SidebarMenu label={DOCTOR_SIDEBAR_OPTION.MORE} />
        {isCollapsed ? (
          <ChevronUp width={20} height={20} color={Colors.grey} />
        ) : (
          <ChevronDown width={20} height={20} color={Colors.grey} />
        )}
      </Button>
      {isCollapsed && (
        <div className="sidebar-menu-options-container pl-6">
          {DOCTOR_SIDEBAR_MORE_MENU_OPTIONS.map(option => (
            <SidebarMenu
              key={option.label}
              label={option.label}
              isSelected={selectedMenu === option.label}
              onClick={() => {
                if (option.label === DOCTOR_SIDEBAR_OPTION.PHIC_SEARCH) {
                  redirectToPHICSite()
                } else {
                  router.push(option.path)
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CollapsibleSidebarMenu
