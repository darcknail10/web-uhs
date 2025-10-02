/*
 * Created Date: February 5th 2025, 3:17:43 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: March 21st 2025, 5:28:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const FulfilledOrderCard = ({
  fulfilledOrders,
}: {
  fulfilledOrders: PharmacyOrderType[]
}): ReactNode => {
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    if (fulfilledOrders.length > 0) {
      setIsLoading(false)
    }
  }, [fulfilledOrders])

  return (
    <Card className="no-hover-card">
      <CardContent className="card-content">
        <div className="flex flex-col flex-1 gap-1 text-xs">
          <h6 className="h6-bold">Fulfilled Orders</h6>

          {isLoading ? (
            <div className="flex flex-col gap-2">
              {[...Array(3)].map((_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="grid grid-cols-3 border-b pb-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16 justify-self-end" />
                  <Skeleton className="h-4 w-16 justify-self-end" />
                </div>
              ))}
              <div className="grid grid-cols-2">
                <Skeleton className="h-4 w-32 font-bold" />
                <Skeleton className="h-4 w-20 justify-self-end" />
              </div>
            </div>
          ) : (
            <>
              {fulfilledOrders.map(item => (
                <div
                  key={item.pharmacyOrderId}
                  className="grid grid-cols-3 border-b pb-1">
                  <p>{item.medicine}</p>
                  <p className="justify-self-end">{`₱${item.price} x${item.orderedQty}`}</p>
                  <p className="justify-self-end">{`₱${item.amount}`}</p>
                </div>
              ))}
              <div className="grid grid-cols-2">
                <p>Total</p>
                <p className="justify-self-end">{`₱${fulfilledOrders.reduce((total, item) => total + item.amount, 0).toFixed(2)}`}</p>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default FulfilledOrderCard
