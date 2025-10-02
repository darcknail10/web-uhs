/*
 * Created Date: December 11th 2024, 1:35:36 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:38:47 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Button } from '@/components/ui/button'
import { PAGE_URL } from '@/utils/fixtures'

const MyProfileButton: FC = () => {
  const router: NextRouter = useRouter()

  const handleClick = () => {
    router.push(PAGE_URL.PROFILE)
  }

  if (router.pathname === PAGE_URL.PROFILE) {
    return null
  }

  return (
    <Button className="primary w-[121px]" onClick={handleClick}>
      My Profile
    </Button>
  )
}

export default MyProfileButton
