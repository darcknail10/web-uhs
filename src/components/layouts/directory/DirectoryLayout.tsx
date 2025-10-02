/*
 * Created Date: January 16th 2025, 6:42:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 17th 2025, 7:29:51 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'

interface IDirectoryProps {
  header: string
  children: ReactNode
}

const DirectoryLayout: React.FC<IDirectoryProps> = ({
  header,
  children,
}: IDirectoryProps): ReactNode => (
  <div className="p-6 pl-1 m-auto w-fit bg-white">
    <BackNavigationButton />
    <h3 className="mt-5 mb-8 mr-0">{header}</h3>
    <div className="flex flex-col gap-6 ml-6">{children}</div>
  </div>
)

export default DirectoryLayout
