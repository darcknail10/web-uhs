/*
 * Created Date: February 10th 2025, 10:15:08 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 19th 2025, 9:33:22 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode } from 'react'
import { useRouter } from 'next/router'
import CreateUserForm from '@/components/forms/CreateUserForm'
import CenterLayout from '@/components/layouts/CenterLayout'

const CreateUserPage: NextPageWithLayout = (): ReactNode => {
  const router = useRouter()

  return (
    <CenterLayout
      contentClassName="!p-0"
      className="max-w-[600px] !p-0"
      onBack={() => router.back()}>
      <CreateUserForm />
    </CenterLayout>
  )
}

export default CreateUserPage
