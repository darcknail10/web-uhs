/*
 * Created Date: January 3rd 2025, 11:12:27 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 13th 2025, 2:41:27 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import HospitalServiceCard from '@/components/ui/card/HospitalServiceCard'
import { getCardIcon } from '@/utils/getIcons'

const FAQList: React.FC<ICardListProps> = ({
  keyPrefix,
  listItems,
}: ICardListProps): ReactNode => (
  <div className="service-list-grid">
    {listItems.map((item, index) => (
      <HospitalServiceCard
        key={`${keyPrefix}-${index}`}
        label={item.title || ''}>
        <Image src={getCardIcon(item.title || '')} alt="" />
      </HospitalServiceCard>
    ))}
  </div>
)

export default FAQList
