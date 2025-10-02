/*
 * Created Date: December 10th 2024, 11:23:06 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 13th 2025, 11:49:18 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { ReactNode } from 'react'
import Link from 'next/link'
import useUiStore from '@/state/useUiStore'

interface INavigationTabProps {
  label: string
  url: string
}

const NavigationTab: React.FC<INavigationTabProps> = ({
  label,
  url,
}: INavigationTabProps): ReactNode => {
  const selectedTab: string = useUiStore(state => state.selectedNavigationTab)
  const setSelectedTab: SetSelectedNavigationTabFunctionType = useUiStore(
    state => state.setSelectedNavigationTab,
  )

  const handleClick = () => {
    setSelectedTab(label)
  }

  return (
    <Link href={url}>
      <h4
        className={`font-bold ${selectedTab === label && 'text-primary'}`}
        onClick={handleClick}>
        {label}
      </h4>
    </Link>
  )
}

export default NavigationTab
