/*
 * Created Date: February 6th 2025, 6:42:26 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 7:05:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

interface ISectionHeadingProps {
  header: string
}

const SectionHeading: React.FC<ISectionHeadingProps> = ({
  header,
}: ISectionHeadingProps): ReactNode => (
  <h6 className="h6-bold pt-4 pb-2">{header}</h6>
)

export default SectionHeading
