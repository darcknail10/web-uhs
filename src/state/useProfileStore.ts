/*
 * Created Date: January 31st 2025, 6:47:25 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 14th 2025, 4:39:17 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  getUserProfile,
  saveUserProfileImage,
} from '@/services/userProfileService'
import { updateUserSettings } from '@/services/userSettingsService'
import useAuthStore from '@/state/useAuthStore'

const initialState: IUserProfile = {
  userProfile: {
    patientNo: '',
    firstName: '',
    contactNo: '',
    emailAddress: '',
    lastName: '',
    gender: '',
    birthdate: undefined,
    middleName: '',
    userName: '',
    avatar: '',
    iconUrl: '',
  },
  hasHydrated: false,
}

const useProfileStore = create<IUserProfile & UserProfileStoreAction>()(
  persist(
    (set, get) => ({
      ...initialState,
      setProfileImage: avatar =>
        set(state => {
          const userProfile = {
            ...state.userProfile,
            avatar,
          }
          return { userProfile }
        }),
      setUserProfile: userProfile => set({ userProfile }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
      getUserProfileFromApi: async () => {
        const { user } = useAuthStore.getState()
        const response = await getUserProfile({ userID: user?.patientId })

        set(state => {
          const userProfile = {
            patientNo: response.patient_No,
            firstName: response.first_Name,
            contactNo: response.contact_No_1,
            emailAddress: response.email_Address,
            lastName: response.last_Name,
            gender: response.gender,
            birthdate: response.birthdate,
            middleName: response.middle_Name,
            userName: response.user_Name,
            avatar: state.userProfile?.avatar || '',
            iconUrl: state.userProfile?.iconUrl || '',
          }

          return { userProfile }
        })
      },
      uploadProfileImage: async (file: ProfileImageType) => {
        const { user } = useAuthStore.getState()
        const { data } = await saveUserProfileImage({
          userID: user?.patientId,
          file,
        })

        set(state => {
          const userProfile = data
            ? { ...state.userProfile, avatar: data }
            : state.userProfile
          return { userProfile }
        })
      },
      updateEmailAddressFromApi: async (email: string) => {
        const { user } = useAuthStore.getState()
        const response = await updateUserSettings({
          userName: user?.username || '',
          email,
        })

        return response
      },
      updateMobileNumberFromApi: async (mobileNumber: string) => {
        const { user } = useAuthStore.getState()
        const response = await updateUserSettings({
          userName: user?.username || '',
          mobileNumber,
        })

        return response
      },
      reset: () => set(initialState),
      setProfileImg: avatar =>
        set(state => {
          const userProfile = {
            ...state.userProfile,
            avatar,
          }
          return { userProfile }
        }),
      getProfileImg: () => get().userProfile.avatar ?? '',
    }),
    {
      name: 'profile-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)

export default useProfileStore
