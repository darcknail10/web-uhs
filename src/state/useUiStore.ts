/*
 * Created Date: December 10th 2024, 2:54:18 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 13th 2025, 11:58:54 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { create } from 'zustand'
import { HOME_PAGE_LABEL } from '@/lib/constants'

const useUiStore = create<UiStoreStateType>(set => ({
  selectedNavigationTab: HOME_PAGE_LABEL,
  setSelectedNavigationTab: (selectedTab: string) =>
    set({ selectedNavigationTab: selectedTab }),
  accountRecoveryStep: 'verifyPatient',
  setAccountRecoveryStep: (state: AccountRecoveryStepType) =>
    set({ accountRecoveryStep: state }),
}))

export default useUiStore
