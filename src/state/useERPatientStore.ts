/*
 * Created Date: July 2nd 2025, 1:16:38 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ERPatientState {
  erPatientData: ERPatientType | null
  erPatientPFData: InPatientProfessionalFeeData | null
  setERPatientData: (data: ERPatientType | null) => void
  setERPatientPfData: (
    erPatientPFData: InPatientProfessionalFeeData | null,
  ) => void
  reset: () => void
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
}

const initialState: Pick<
  ERPatientState,
  'erPatientData' | 'erPatientPFData' | 'hasHydrated'
> = {
  erPatientData: null,
  erPatientPFData: null,
  hasHydrated: false,
}

const useERPatientStore = create<ERPatientState>()(
  persist(
    set => ({
      ...initialState,
      setERPatientData: data => set({ erPatientData: data }),
      setERPatientPfData: (
        erPatientPFData: InPatientProfessionalFeeData | null,
      ) => set({ erPatientPFData }),
      reset: () => set(initialState),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
    }),
    {
      name: 'erpatient-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)

export default useERPatientStore
