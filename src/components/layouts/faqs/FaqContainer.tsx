/*
 * Created Date: February 8th 2025, 12:36:23 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 8th 2025, 1:32:14 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'

interface IFaqContainerProps {
  children: ReactNode
  className?: string
}

const FaqContainer: React.FC<IFaqContainerProps> = ({
  children,
  className,
}: IFaqContainerProps) => (
  <div className={clsx('pb-10 w-full', className)}>{children}</div>
)

export default FaqContainer
