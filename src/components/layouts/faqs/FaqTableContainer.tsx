/*
 * Created Date: February 8th 2025, 8:56:44 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 8th 2025, 9:06:04 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { ReactNode } from 'react'
import clsx from 'clsx'

interface IFaqTableContainerProps {
  children: ReactNode
  className?: string
}

const FaqTableContainer: React.FC<IFaqTableContainerProps> = ({
  children,
  className = '',
}: IFaqTableContainerProps) => (
  <div className={clsx('border-t border-greyIcon', className)}>{children}</div>
)

export default FaqTableContainer
