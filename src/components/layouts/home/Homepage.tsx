/*
 * Created Date: January 16th 2025, 3:41:19 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 7th 2025, 1:52:49 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import RootLayout from '@/components/layout'
import DirectoryAndFAQs from '@/components/layouts/home/DirectoryAndFAQs'
import PendingAppointmentsSection from '@/components/layouts/home/PendingAppointmentsSection'
import PromotionSection from '@/components/layouts/home/PromotionSection'
import WelcomeUserBanner from '@/components/layouts/home/WelcomeUserBanner'
import FloatingFAQButton from '@/components/ui/custom/faqs/FloatingFAQButton'

const Homepage = () => (
  <RootLayout>
    <main className="flex flex-col gap-2.5">
      <WelcomeUserBanner />
      <PendingAppointmentsSection />
      <div className="flex flex-row gap-8 w-full pt-4">
        <DirectoryAndFAQs />
        <PromotionSection />
      </div>
      <FloatingFAQButton />
    </main>
  </RootLayout>
)

export default Homepage
