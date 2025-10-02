/*
 * Created Date: February 5th 2025, 1:57:37 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: March 14th 2025, 12:50:29 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC } from 'react'
import { Fragment } from 'react'
import Image from 'next/image'
import ContentContainer from '@/components/layouts/ContentContainer'
import PlaceholderImage from '@/public/images/placeholder.svg'

import OrderListItem from '../pharmacy/OrderListItem'

interface ICheckoutOrderListProps {
  orders: CheckoutOrderItemType[]
}

const CheckoutOrderList: FC<ICheckoutOrderListProps> = ({
  orders,
}: ICheckoutOrderListProps) => {
  return (
    <ContentContainer
      title=""
      className="max-w-[560px]"
      hasTitleButton={false}
      hasSubtitle={false}
      isBackHidden={true}
      contentClassName="px-6 pt-4 pb-9">
      <div className="flex flex-col gap-4">
        <h6 className="h6-bold">Your Orders</h6>
        {orders?.map((order, index) => (
          <div className="flex flex-row gap-4" key={index}>
            <Image
              src={order.imageUrl || PlaceholderImage}
              alt="placeholder"
              width={80}
              height={80}
              className="w-[80px] aspect-square rounded-md object-cover object-center"
            />
            <Fragment>
              <div className="flex flex-col justify-between body-regular w-full">
                <OrderListItem
                  itemName={order.genericName}
                  pack={order.brandName}
                  price={order.price}
                  quantity={order.qty}
                />
              </div>
            </Fragment>
          </div>
        ))}
      </div>
    </ContentContainer>
  )
}

export default CheckoutOrderList
