/*
 * Created Date: February 11th 2025, 4:52:18 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LOCATION_OPTIONS } from '@/utils/fixtures'

const initialState: LocationStoreStateType = {
  location: '-',
  hasHydrated: false,
}

export const useLocationStore = create<
  LocationStoreStateType & LocationStoreActionType
>()(
  persist(
    set => ({
      ...initialState,
      getLocationDetails: location =>
        LOCATION_OPTIONS.find(loc => loc.value === location),
      setLocation: (location: string) => {
        set({ location })
      },
      resetLocation: () => set(initialState),
      setHasHydrated: (hasHydrated: boolean) => set({ hasHydrated }),
    }),
    {
      name: 'bag-location-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)
