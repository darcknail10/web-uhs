/*
 * Created Date: February 10th 2025, 1:57:09 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:53:19 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React from 'react'
import ChangePasswordForm from '@/components/forms/ChangePasswordForm'
import CenterLayout from '@/components/layouts/CenterLayout'

const ChangePassword: NextPageWithLayout = () => {
  return (
    <CenterLayout title="Change Password" className="max-w-[520px]">
      <ChangePasswordForm />
    </CenterLayout>
  )
}

export default ChangePassword
