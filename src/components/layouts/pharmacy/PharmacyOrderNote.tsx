/*
 * Created Date: February 5th 2025, 9:06:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 9:12:17 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { Colors } from '@/fixtures/colors'
import { COLOR_CODE } from '@/utils/fixtures'

const PharmacyOrderNote: React.FC = (): ReactNode => (
  <div className="flex flex-col gap-4">
    <div className="flex flex-row items-center gap-1">
      <CircleAlert
        fill={COLOR_CODE.CHONG_HUA_GREEN}
        stroke={Colors.bgLight1}
        size={16}
      />
      <p className="font-poppins-bold">NOTE</p>
    </div>
    <p>
      When your order is ready for pick-up, we will only hold it at the store
      within the day.
    </p>
    <p>
      Your order will automatically be cancelled if it is not processed and
      picked up within store hours.
    </p>
  </div>
)

export default PharmacyOrderNote
