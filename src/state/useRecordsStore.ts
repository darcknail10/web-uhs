/*
 * Created Date: February 13th 2025, 4:30:49 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 24th 2025, 7:15:38 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type RecordStoreState = {
  recordsForView: AllMedRecordsDataTypes
  recordsSoaView: SoaDataType
  recordActiveTab: string
  hasHydrated: boolean
}

const initialState = {
  recordsSoaView: {
    account_No: '',
    account_Type: '',
    admission_Date: '',
    admission_Status: '',
    date_Updated: '',
    direct_File: '',
    discharged_Date: '',
    site: '',
    site_Desc: '',
  },
  recordsForView: {
    patient_no: '',
    accountNo: '',
    site: '',
    admissionDate: '',
    dischargedDate: '',
    roomNo: '',
    type: '',
    site_Desc: '',
  },
  recordActiveTab: '',
  hasHydrated: false,
}

type RecordsActionsDataTypes = {
  setRecordsForView: (_value: AllMedRecordsDataTypes) => void
  setDownloadSoaForView: (_value: SoaDataType) => void
  setHasHydrated: (_value: boolean) => void
  setRecordActiveTab: (_value: string) => void
  reset: () => void
}

const useRecordStore = create<RecordStoreState & RecordsActionsDataTypes>()(
  persist(
    set => ({
      ...initialState,
      setDownloadSoaForView: recordsSoaView => set({ recordsSoaView }),
      setRecordsForView: recordsForView => set({ recordsForView }),
      setRecordActiveTab: recordActiveTab => set({ recordActiveTab }),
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

export default useRecordStore
