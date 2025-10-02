/*
 * Created Date: February 10th 2025, 1:41:03 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 14th 2025, 9:32:42 am
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactNode, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Cookies from 'universal-cookie'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import doctorDetailStore from '@/state/doctorDetailStore'
import useProfileStore from '@/state/useProfileStore'
import { UHS_SESSION, USER_ROLES } from '@/utils/fixtures'
const AccountDetailsForm = dynamic(
  () => import('@/components/forms/AccountDetailsForm'),
  {
    ssr: false,
  },
)

const AccountDetailsScreen: NextPageWithLayout = (): ReactNode => {
  type AccountDatialType = {
    firstName: string
    middleName: string
    lastName: string
    gender: string
    birthdate: Date | undefined
    contactNo: string
    userName: string
    emailAddress: string
    avatar: string | null
    iconUrl?: string | null
    // For Doctors only
    doctorCode?: string
    nationality?: string
    title?: string
    ptrNumber?: string
    s2Number?: string
    mainSpeciality?: string
    subSpeciality?: string
    others?: string
    prcLicenseExpiry: string
    prcLicenseExpirationDaysLeft: string
    phicAccreditationExpiry: string
    phicAccreditationExpirationDaysLeft: string
  }
  const cookies = new Cookies()
  const session = cookies.get(UHS_SESSION)
  const role = session?.user?.role

  const {
    getUserProfileFromApi,
    userProfile: userDetails,
    uploadProfileImage,
  } = useProfileStore()

  const {
    getDoctorDetailApi,
    doctorProfile,
    uploadProfileImage: docUploadImg,
    getOthers,
  } = doctorDetailStore()

  useEffect(() => {
    if (role === USER_ROLES.DOCTOR) {
      getDoctorDetailApi()
    } else {
      getUserProfileFromApi()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role])

  const onSaveProfileImage = async (file: ProfileImageType): Promise<void> => {
    if (role === USER_ROLES.DOCTOR) {
      await docUploadImg(file, getOthers())
    } else {
      await uploadProfileImage(file)
    }
  }

  // Construct a valid AccountProfileDataType object safely
  const baseProfile = role === USER_ROLES.DOCTOR ? doctorProfile : userDetails

  const userProfile: AccountDatialType = {
    ...baseProfile,
    prcLicenseExpiry: baseProfile.prcLicenseExpiry ?? '',
    prcLicenseExpirationDaysLeft:
      baseProfile.prcLicenseExpirationDaysLeft ?? '',
    phicAccreditationExpiry: baseProfile.phicAccreditationExpiry ?? '',
    phicAccreditationExpirationDaysLeft:
      baseProfile.phicAccreditationExpirationDaysLeft ?? '',
  }

  return (
    <main className="flex flex-1 p-6 justify-center">
      <div className="flex flex-col w-full max-w-xl gap-2">
        <BackNavigationButton />
        <h2 className="page-title">Profile Details</h2>
        <AccountDetailsForm
          onSave={onSaveProfileImage}
          userProfileData={userProfile}
        />
      </div>
    </main>
  )
}

export default AccountDetailsScreen
