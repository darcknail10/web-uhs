/*
 * Created Date: February 3rd 2025, 12:55:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 10:28:17 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import FaqsAccordion from '@/components/layouts/faqs/FaqsAccordion'

interface IFaqDetailsProps {
  sectionName?: string
  details: FaqType[]
}

const FaqDetails: React.FC<IFaqDetailsProps> = ({
  sectionName,
  details,
}: IFaqDetailsProps): ReactNode => {
  return (
    <div className="flex flex-col gap-4">
      {sectionName && <h4 className="text-xl">{sectionName}</h4>}
      <FaqsAccordion contents={details} />
    </div>
  )
}

export default FaqDetails
