/*
 * Created Date: February 5th 2025, 1:52:08 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: February 18th 2025, 10:49:24 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import PharmacyLocation from '@/components/layouts/pharmacy/PharmacyLocation'
interface CheckoutLocationInfoProps {
  site: string
}

const CheckoutLocationInfo: FC<CheckoutLocationInfoProps> = ({ site }) => (
  <ContentContainer
    title="Checkout"
    className="max-w-[560px]"
    hasTitleButton={false}
    hasSubtitle={false}>
    <PharmacyLocation site={site} />
  </ContentContainer>
)

export default CheckoutLocationInfo
