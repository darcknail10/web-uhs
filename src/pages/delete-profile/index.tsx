/*
 * Created Date: September 1st 2025, 10:49:00 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: September 1st 2025, 1:16:43 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { ReactNode } from 'react'
import DeleteProfilePageFormLayout from '@/components/layouts/forms/DeleteProfileFormLayout'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const DeleteProfilePage: NextPageWithLayout = (): ReactNode => {
  return (
    <div className="flex flex-1 p-6 overflow-auto justify-center">
      <DeleteProfilePageFormLayout label="Permanently delete your Chong Hua Experience account." />
    </div>
  )
}

DeleteProfilePage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default DeleteProfilePage
