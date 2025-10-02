/*
 * Created Date: February 5th 2025, 11:52:42 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 6:52:15 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Check, RefreshCcw } from 'lucide-react'
import TimelineIcon from '@/components/ui/custom/TimelineIcon'
import GrayBagIcon from '@/public/icons/pharmacy/gray-bag.svg'
import GreenBagIcon from '@/public/icons/pharmacy/green-bag.svg'
import PaperIcon from '@/public/icons/pharmacy/paper.svg'
import { PharmacyOrderStatus } from '@/utils/fixtures'

const ActiveLine: React.FC = (): ReactNode => (
  <hr className="h-1 my-8 bg-primary border-0 dark:bg-gray-700 w-full" />
)

const InactiveLine: React.FC = (): ReactNode => (
  <hr className="h-1 my-8 bg-gray-200 border-0 dark:bg-gray-700 w-full" />
)

const OrderStatusTimeline: React.FC<IPharmacyOrderStatusProps> = ({
  status,
}: IPharmacyOrderStatusProps): ReactNode => {
  return (
    <div className="flex flex-row justify-between items-center w-full">
      <div>
        <TimelineIcon iconType="active-circle">
          <Image src={PaperIcon} alt="" width={15} height={15} />
        </TimelineIcon>
      </div>

      {[
        PharmacyOrderStatus.PROCESSING,
        PharmacyOrderStatus.READY,
        PharmacyOrderStatus.COMPLETED,
      ].includes(status) ? (
        <>
          <ActiveLine />
          <div>
            <TimelineIcon iconType="active-circle">
              <RefreshCcw stroke="white" size={15} />
            </TimelineIcon>
          </div>
        </>
      ) : (
        <>
          <InactiveLine />
          <div>
            <TimelineIcon iconType="inactive-circle">
              <RefreshCcw stroke="white" size={15} />
            </TimelineIcon>
          </div>
        </>
      )}

      {[PharmacyOrderStatus.READY, PharmacyOrderStatus.COMPLETED].includes(
        status,
      ) ? (
        <>
          <ActiveLine />
          <div>
            <TimelineIcon iconType="active-circle">
              <Image src={GreenBagIcon} alt="" width={15} height={15} />
            </TimelineIcon>
          </div>
        </>
      ) : (
        <>
          <InactiveLine />
          <div>
            <TimelineIcon iconType="inactive-circle">
              <Image src={GrayBagIcon} alt="" width={15} height={15} />
            </TimelineIcon>
          </div>
        </>
      )}

      {status === PharmacyOrderStatus.COMPLETED ? (
        <>
          <ActiveLine />
          <div>
            <TimelineIcon iconType="active-circle">
              <Check stroke="white" size={15} />
            </TimelineIcon>
          </div>
        </>
      ) : (
        <>
          <InactiveLine />
          <div>
            <TimelineIcon iconType="inactive-circle">
              <Check stroke="white" size={15} />
            </TimelineIcon>
          </div>
        </>
      )}
    </div>
  )
}

export default OrderStatusTimeline
