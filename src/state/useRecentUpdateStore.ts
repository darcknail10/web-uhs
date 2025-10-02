/*
 * Created Date: January 16th 2025, 7:55:40 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 16th 2025, 8:00:55 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState: RecentUpdateStoreStateType = {
  email: null,
  countryCode: null,
  mobileNumber: null,
  recentlyUpdated: false,
}

export const useRecentUpdateStore = create<
  RecentUpdateStoreStateType & RecentUpdateStoreActionType
>()(
  persist(
    set => ({
      ...initialState,
      setEmail: email => set({ email }),
      setCountryCode: countryCode => set({ countryCode }),
      setMobileNumber: mobileNumber => set({ mobileNumber }),
      setRecentlyUpdated: recentlyUpdated => set({ recentlyUpdated }),
      reset: () => set(initialState),
    }),
    {
      name: 'recent-update-store',
    },
  ),
)
