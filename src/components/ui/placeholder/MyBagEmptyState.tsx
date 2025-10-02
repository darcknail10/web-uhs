/*
 * Created Date: February 4th 2025, 11:21:35 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import Image from 'next/image'
import { useRouter } from 'next/router'
import { includes } from 'lodash'
import EmptyBagIcon from '@/public/images/empty-bag.svg'
import { PAGE_URL } from '@/utils/fixtures'

import { Button } from '../button'

const MyBagEmptyState = () => {
  const router = useRouter()

  const bagRoutes = [
    { path: PAGE_URL.PHARMACY_ORDERS, buttonText: 'Order Medicine Now' },
    {
      path: PAGE_URL.OUTPATIENT_DIAGNOSTICS,
      buttonText: 'Book Appointment Now',
    },
    // Add more bag routes here as needed
  ]
  const currentRoute = bagRoutes.find(route =>
    includes(router.asPath, route.path),
  )

  return (
    <div className="flex flex-col w-full items-center gap-3 py-16">
      <Image
        src={EmptyBagIcon}
        alt="Empty List Icon"
        width={120}
        height={120}
        priority
      />

      <h3 className="text-grey-500">Your Bag is Empty</h3>
      <p className="text-xs text-gray-500">
        Looks like you haven&apos;t added anything to your bag yet
      </p>
      <Button
        variant="outline"
        size="sm"
        className="appointment-btn"
        onClick={() => router.push(PAGE_URL.HOSPITAL_SERVICES)}>
        {currentRoute?.buttonText}
      </Button>
    </div>
  )
}

export default MyBagEmptyState
