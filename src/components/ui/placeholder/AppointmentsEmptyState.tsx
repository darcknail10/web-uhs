/*
 * Created Date: January 17th 2025, 1:10:21 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 5th 2025, 4:02:45 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import emptyListIcon from '@/public/images/empty-list.svg'
import { PAGE_URL } from '@/utils/fixtures'

import { Button } from '../button'

const AppointmentsEmptyState = () => {
  const router: NextRouter = useRouter()

  return (
    <div className="flex flex-col w-full items-center gap-3 py-4">
      <Image
        src={emptyListIcon}
        alt="Empty List Icon"
        width={120}
        height={120}
        priority
      />
      <p className="text-xs text-gray-500">
        It looks like you don&apos;t have any upcoming appointments. Let&apos;s
        get you started!
      </p>
      <Button
        variant="outline"
        size="sm"
        className="appointment-btn"
        onClick={() => router.push(PAGE_URL.SELF_SERVICE)}>
        Explore Services
      </Button>
    </div>
  )
}

export default AppointmentsEmptyState
