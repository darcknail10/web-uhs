/*
 * Created Date: July 2nd 2025, 1:16:38 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface InPatientState {
  inPatientData: InPatientDataType | null
  inPatientPFData: InPatientProfessionalFeeData | null
  setInPatientData: (data: InPatientDataType | null) => void
  setInPatientPfData: (
    inPatientPFData: InPatientProfessionalFeeData | null,
  ) => void
  reset: () => void
  hasHydrated: boolean
  setHasHydrated: (hasHydrated: boolean) => void
}

const initialState: Pick<
  InPatientState,
  'inPatientData' | 'inPatientPFData' | 'hasHydrated'
> = {
  inPatientData: null,
  inPatientPFData: null,
  hasHydrated: false,
}

const useInPatientStore = create<InPatientState>()(
  persist(
    set => ({
      ...initialState,
      setInPatientData: data => set({ inPatientData: data }),
      setInPatientPfData: (
        inPatientPFData: InPatientProfessionalFeeData | null,
      ) => set({ inPatientPFData }),
      reset: () => set(initialState),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
    }),
    {
      name: 'inpatient-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)

export default useInPatientStore
