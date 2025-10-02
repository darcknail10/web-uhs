/*
 * Created Date: January 17th 2025, 11:38:34 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 18th 2025, 8:42:36 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React from 'react'

import PromotionsCarousel from '../../ui/carousel/PromotionsCarousel'

const PromotionSection = () => {
  return (
    <div className="w-1/2">
      <h5 className="h5-bold">Promotions and Updates</h5>
      <div className="mt-5">
        <PromotionsCarousel />
      </div>
    </div>
  )
}

export default PromotionSection
