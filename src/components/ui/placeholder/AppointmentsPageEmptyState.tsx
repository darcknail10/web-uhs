/*
 * Created Date: January 17th 2025, 5:38:13 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 5th 2025, 4:02:56 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import emptyListIcon from '@/public/images/empty-list.svg'
import { PAGE_URL } from '@/utils/fixtures'

import { Button } from '../button'

const AppointmentsPageEmptyState = () => {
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
      <h3 className="text-grey-500">No Updates Available</h3>
      <p className="text-xs text-grey-500">
        Check back here for your latest updates of your appointments and
        requests.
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

export default AppointmentsPageEmptyState
