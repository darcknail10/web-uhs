/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Friday January 3rd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 1:04:53 pm
 * ---------------------------------------------
 */

import React from 'react'
import WelcomeUserBanner from '@/components/layouts/home/WelcomeUserBanner'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import ProfileTab from '@/components/ui/tab/ProfileTab'

const ProfileScreen = () => {
  return (
    <main className="flex flex-col gap-4 pb-20">
      <BackNavigationButton />
      <h2 className="p-2.5 text-primary">My Profile</h2>
      <WelcomeUserBanner />
      <ProfileTab />
    </main>
  )
}

export default ProfileScreen
