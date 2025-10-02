/*
 * Created Date: March 12th 2025, 12:30:32 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 24th 2025, 5:17:09 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { NO } from '@/utils/fixtures'

const initialState: DiagnosticStoreDataType = {
  dynamicSearchParams: {
    requestingDoctorId: '',
    requestingDoctorName: '',
    siteId: 0,
    departmentId: '',
    departmentName: '',
    search: '',
    pxiTypeId: '',
    pageNumber: 1,
    pageSize: 10,
  },
  selectedService: {
    id: 0,
    name: '',
    site: '',
    hisSiteCode: '',
    serviceId: '',
    isAppointment: false,
    isPrescription: NO,
  },
  doctorsSelection: null,
  patientsList: [],
  hasHydrated: false,
}

export const useDiagnosticStore = create<
  DiagnosticStoreDataType & ActionDiagnosticStoreDataType
>()(
  persist(
    set => ({
      ...initialState,
      setDynamicSeachParams: dynamicSearchParams =>
        set({ dynamicSearchParams }),
      setDoctorsForSelection: doctorsSelection => set({ doctorsSelection }),
      setSelectedService: selectedService => set({ selectedService }),
      setPatientList: patientsList => set({ patientsList }),
      setHasHydrated: (hasHydrated: boolean) => set({ hasHydrated }),
      resetSearchDynamicParams: () =>
        set({ dynamicSearchParams: initialState.dynamicSearchParams }),
      resetSelectedService: () =>
        set({ selectedService: initialState.selectedService }),
      reset: () => set(initialState),
    }),
    {
      name: 'diagnostic-services-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)
