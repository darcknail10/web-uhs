/*
 * Created Date: February 2nd 2025, 12:06:33 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: June 10th 2025, 4:38:41 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState: AccountPaymentStoreStateType = {
  patientNo: '',
  patientName: '',
  accountNo: '',
  referenceId: '',
  serviceRequestId: '',
  receivedFrom: '',
  description: '',
  officialReceiptTo: '',
  contactNo: {
    countryCode: '',
    number: '',
  },
  amount: 0,
  modeOfPayment: '',
  site: '',
  initiatedFrom: '',
}

export const useAccountPayment = create<
  AccountPaymentStoreStateType & AccountPaymentStoreActionType
>()(
  persist(
    set => ({
      ...initialState,
      setPatientNo: patientNo => set({ patientNo }),
      setPatientName: patientName => set({ patientName }),
      setAccountNo: accountNo => set({ accountNo }),
      setReferenceId: referenceId => set({ referenceId }),
      setServiceRequestId: serviceRequestId => set({ serviceRequestId }),
      setReceivedFrom: receivedFrom => set({ receivedFrom }),
      setDescription: description => set({ description }),
      setOfficialReceiptTo: officialReceiptTo => set({ officialReceiptTo }),
      setContactNo: contactNo => set({ contactNo }),
      setAmount: amount => set({ amount }),
      setModePayment: modeOfPayment => set({ modeOfPayment }),
      setSite: site => set({ site }),
      setInitiatedFrom: initiatedFrom => set({ initiatedFrom }),
    }),
    {
      name: 'account-payment-store',
    },
  ),
)

export default useAccountPayment
