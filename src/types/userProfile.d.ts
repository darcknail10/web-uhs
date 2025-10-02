/*
 * Created Date: January 31st 2025, 8:33:30 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: April 10th 2025, 7:56:46 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

type UserProfileType = {
  patientNo: string
  firstName: string
  contactNo: string
  emailAddress: string
  lastName: string
  gender: string
  birthdate: undefined | Date
  middleName: string
  userName: string
  avatar: string
  iconUrl: string
  // For Doctors only
  doctorCode?: string
  nationality?: string
  title?: string
  ptrNumber?: string
  s2Number?: string
  mainSpeciality?: string
  subSpeciality?: string
  prcLicenseExpiry?: string
  prcLicenseExpirationDaysLeft?: string
  phicAccreditationExpiry?: string
  phicAccreditationExpirationDaysLeft?: string
}

interface IUserProfile {
  userProfile: UserProfileType
  hasHydrated: boolean
}

type ProfileImageType = (BlobPart & { type: string }) | FormDataEntryValue

type SetUserProfile = (_user: UserProfileType) => void
type GetUserProfileFromApiType = () => void
type UploadProfileImageType = (_file: ProfileImageType) => void
type SetProfileImageType = (_avatar: string) => void

type UserProfileStoreAction = {
  setProfileImage: SetProfileImageType
  setUserProfile: SetUserProfile
  setHasHydrated: globalThis.SetHasHydratedFunctionType
  getUserProfileFromApi: GetUserProfileFromApiType
  uploadProfileImage: UploadProfileImageType
  reset: globalThis.NoParamsVoidFunctionType
  updateEmailAddressFromApi: (_email: string) => UpdateUserSettingsResponseType
  updateMobileNumberFromApi: (
    _mobileNumber: string,
  ) => UpdateUserSettingsResponseType
  setProfileImg: (avatar: string | null | blob) => void
  getProfileImg: () => string
}

type UserProfileResponseType = {
  patient_No: string
  first_Name: string
  contact_No_1: string
  email_Address: string
  last_Name: string
  gender: string
  birthdate: undefined | Date
  middle_Name: string
  user_Name: string
  suffix?: string
}

type ProfileDetailsType = {
  userID?: string | null
}

type SaveUserProfileImageType = {
  userID?: string | null
  file: ProfileImageType
  others?: string
}

type UploadProfileImageDataType = {
  data: string
  message: string
  hasData: boolean
}
