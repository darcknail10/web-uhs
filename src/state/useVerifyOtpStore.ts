/*
 * Created Date: January 14th 2025, 6:19:37 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 3rd 2025, 8:54:53 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { constants } from '@/lib/constants'

const initialState: VerifyOtpStoreStateType = {
  type: null,
  value: null,
  timer: constants.RESEND_OTP_TIMER,
  action: null,
  runOtpApi: undefined,
  runResetOtpApi: undefined,
  otpToastMessage: '',
  goToPage: '',
  clearBackHistory: false,
}

export const useVerifyOtpStore = create<
  VerifyOtpStoreStateType & VerifyOtpStoreActionType
>()(
  persist(
    set => ({
      ...initialState,
      setClearBackHistory: clearBackHistory => set({ clearBackHistory }),
      setGoToPage: goToPage => set({ goToPage }),
      setToastMessage: otpToastMessage => set({ otpToastMessage }),
      setOtpApiToUse: runOtpApi => set({ runOtpApi }),
      setResetOtpApiToUse: runResetOtpApi => set({ runResetOtpApi }),
      setType: type => set({ type }),
      setValue: value => set({ value }),
      setTimer: timer => set({ timer }),
      setAction: action => set({ action }),
      resetTimer: () => set({ timer: initialState.timer }),
      reset: () => set(initialState),
    }),
    {
      name: 'verify-otp-store',
    },
  ),
)
