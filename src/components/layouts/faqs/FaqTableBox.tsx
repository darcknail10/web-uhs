/*
 * Created Date: February 8th 2025, 8:13:19 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 8th 2025, 8:15:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

interface IFaqTableBoxProps {
  children: ReactNode
  className?: string
}

const FaqTableBox: React.FC<IFaqTableBoxProps> = ({
  children,
  className,
}: IFaqTableBoxProps) => (
  <div className={`faq-table-box ${className}`}>{children}</div>
)

export default FaqTableBox
