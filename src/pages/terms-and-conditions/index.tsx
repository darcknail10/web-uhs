/*
 * Created Date: January 15th 2025, 6:16:43 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 15th 2025, 6:35:46 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { ReactElement } from 'react'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import TermsAndConditions from '@/components/ui/content/TermsAndConditions'

const TermsAndConditionsPage = () => {
  return (
    <div className="flex flex-1 p-6 overflow-auto justify-center">
      <TermsAndConditions />
    </div>
  )
}

TermsAndConditionsPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default TermsAndConditionsPage
