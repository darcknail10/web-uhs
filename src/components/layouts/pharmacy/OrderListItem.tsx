/*
 * Created Date: February 6th 2025, 2:28:00 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 4:02:50 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { formatAmount } from '@/utils/stringHelper'

const OrderListItem: React.FC<IOrderListItemProps> = ({
  itemName,
  pack,
  price,
  quantity,
}: IOrderListItemProps): ReactNode => (
  <div className="flex flex-col w-full">
    <div className="flex flex-row justify-between body-regular w-full">
      <div className="flex flex-col">
        <p className="body-bold text-textPrimary !text-sm">{itemName}</p>
        <p className="capitalize !text-xs text-gray-500">{pack}</p>
        <p className="capitalize !text-sm text-textPrimary pt-1">
          {formatAmount(price)}
        </p>
      </div>
      <div>
        <p className="!text-textTertiary">{`x ${quantity}`}</p>
      </div>
    </div>
    <div>
      <p className="h6-regular place-self-end">
        {formatAmount(price * quantity)}
      </p>
    </div>
  </div>
)

export default OrderListItem
