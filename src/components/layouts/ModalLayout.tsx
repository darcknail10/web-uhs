/*
 * Created Date: January 2nd 2025, 1:02:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 12th 2025, 5:07:13 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface IModalLayoutProps {
  children: ReactNode
  parentContainerClassName?: string
  className?: string
}

const ModalLayout: React.FC<IModalLayoutProps> = ({
  children,
  className,
  parentContainerClassName,
}: IModalLayoutProps): ReactNode => (
  <div
    className={cn(
      'fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10',
      parentContainerClassName,
    )}>
    <div
      className={cn(
        'flex flex-row rounded-lg p-5 bg-white w-[617px] z-20',
        className,
      )}>
      {children}
    </div>
  </div>
)

export default ModalLayout
