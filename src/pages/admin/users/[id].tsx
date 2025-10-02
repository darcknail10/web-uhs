/*
 * Created Date: February 19th 2025, 8:53:32 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import toast from 'react-hot-toast'
import UpdateUserForm from '@/components/forms/CreateUserForm'
import CenterLayout from '@/components/layouts/CenterLayout'
import { getAdminUserDetails } from '@/services/userAdminService'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const UpdateUserPage = () => {
  const router = useRouter()
  const userId = router.query.id as string

  const [userData, setUserData] = useState<AdminUserDetailType>(
    {} as AdminUserDetailType,
  )

  useEffect(() => {
    // TODO: remove once update user functionality is undeferred otherwise force return always
    router.back()

    const loadUserDetails = async () => {
      try {
        const { data, isSuccess } = await getAdminUserDetails(userId)
        if (isSuccess) {
          setUserData({ ...data } as AdminUserDetailType)
        }
      } catch (error) {
        console.error('loadUserDetails error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      }
    }

    loadUserDetails()
  }, [])

  return (
    <CenterLayout
      contentClassName="!p-0"
      className="max-w-[600px] !p-0"
      onBack={() => router.back()}>
      <UpdateUserForm userDetails={userData} />
    </CenterLayout>
  )
}

export default UpdateUserPage
