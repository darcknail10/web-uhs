/*
 * Created Date: December 10th 2024, 4:51:55 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 3rd 2025, 10:27:00 am
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState: AuthStoreStateType = {
  user: null,
  hasHydrated: false,
}

const useAuthStore = create<AuthStoreStateType & AuthStoreActionType>()(
  persist(
    set => ({
      ...initialState,
      setUser: user => set({ user }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
      reset: () => set(initialState),
    }),
    {
      name: 'auth-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)

export default useAuthStore
