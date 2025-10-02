/*
 * Created Date: January 17th 2025, 1:10:21 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 5th 2025, 11:39:47 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import EmptyTransactionIcon from '@/public/images/self-services/empty-transaction-icon.svg'

import { Button } from '../button'

const OnlinePaymentEmptyState = () => {
  const router: NextRouter = useRouter()

  return (
    <div className="flex flex-col w-full items-center gap-3 py-4">
      <Image
        src={EmptyTransactionIcon}
        alt="Empty List Icon"
        width={120}
        height={120}
        priority
      />

      <h3 className="text-grey-500">No Transaction History Available</h3>
      <p className="text-xs text-gray-500">
        You don’t have any transaction visits yet. Once you make a visit, your
        history will appear here.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="appointment-btn"
        onClick={() => router.push('/')}>
        Back to Home
      </Button>
    </div>
  )
}

export default OnlinePaymentEmptyState
