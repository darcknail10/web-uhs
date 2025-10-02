/*
 * Created Date: January 2nd 2025, 3:39:27 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 13th 2025, 10:52:03 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import SearchBar from '@/components/ui/input/SearchBar'

interface IServicePageHeaderProps {
  header: string
  subheader?: string
  withSearchBar?: boolean
}

const ServicePageHeader: React.FC<IServicePageHeaderProps> = ({
  header,
  subheader,
  withSearchBar = false,
}: IServicePageHeaderProps): ReactNode => (
  <>
    <BackNavigationButton />
    <div className="flex flex-row justify-between items-center mt-5 mb-8">
      <div className="py-2.5 pl-4">
        <h2 className="text-primary">{header}</h2>
        {subheader ? <h4>{subheader}</h4> : undefined}
      </div>
      {withSearchBar ? (
        <div>
          <SearchBar />
        </div>
      ) : undefined}
    </div>
  </>
)

export default ServicePageHeader
