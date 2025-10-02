/*
 * Created Date: February 6th 2025, 3:01:52 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 3:41:04 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import OrderListItem from '@/components/layouts/pharmacy/OrderListItem'

interface IOrderListProps {
  items: IOrderListItemProps[]
}

const OrderList: React.FC<IOrderListProps> = ({
  items,
}: IOrderListProps): ReactNode => {
  return items.map((item: IOrderListItemProps) => (
    <OrderListItem
      key={`${item.itemName}-${item.pack}`}
      itemName={item.itemName}
      pack={item.pack}
      price={item.price}
      quantity={item.quantity}
    />
  ))
}

export default OrderList
