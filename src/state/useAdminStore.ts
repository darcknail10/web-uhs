/*
 * Created Date: February 12th 2025, 2:42:40 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 12th 2025, 7:51:26 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState: IUserAdminProfile = {
  userAdminProfile: [],
  profileForEdit: {
    name: '',
    department: '',
    emailAddress: '',
    role: '',
    dateCreated: '',
    userId: '',
    departmentId: '',
    firstName: '',
    lastName: '',
    middleName: '',
    mobileNo: '',
    roleId: '',
    userName: '',
  },
  hasHydrated: false,
}

const useAdminStore = create<IUserAdminProfile & IUserAdminProfileActions>()(
  persist(
    set => ({
      ...initialState,
      setProfileForEdit: id =>
        set(state => {
          const profileForEdit = state.userAdminProfile.find(
            item => item.userId === id,
          )

          return { profileForEdit }
        }),
      setProfile: userAdminProfile => set({ userAdminProfile }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
      reset: () => set(initialState),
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

export default useAdminStore
