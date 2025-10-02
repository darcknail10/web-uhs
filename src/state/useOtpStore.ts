/*
 * Created Date: January 23rd 2025, 12:05:55 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 29th 2025, 1:37:41 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { create } from 'zustand'

const useOtpStore = create<OtpStoreStateType>(set => ({
  otpIdentifier: '',
  setOtpIdentifier: (identifier: string) => set({ otpIdentifier: identifier }),
  verifyOtpUrl: '',
  setVerifyOtpUrl: (url: string) => set({ verifyOtpUrl: url }),
  sendOtpMode: { isSendToEmail: false, isSendToMobile: false },
  setSendOtpMode: (sendMode: SendOtpModeStateType) =>
    set({ sendOtpMode: { ...sendMode } }),
  otp: '',
  setOtp: (otp: string) => set({ otp }),
  userRecoveryDetails: { username: '', patientId: '' },
  setUserRecoveryDetails: (info: UserRecoveryDetailsStateType) =>
    set({ userRecoveryDetails: { ...info } }),
  clearOtpStore: () =>
    set({
      otpIdentifier: '',
      verifyOtpUrl: '',
      sendOtpMode: { isSendToEmail: false, isSendToMobile: false },
      otp: '',
      userRecoveryDetails: { username: '', patientId: '' },
    }),
  recoveryOtpContactDetails: { email: '', mobileNumber: '' },
  setRecoveryOtpContactDetails: (info: RecoveryOtpContactDetailsStateType) =>
    set({ recoveryOtpContactDetails: { ...info } }),
}))

export default useOtpStore
