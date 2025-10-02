import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  getDoctorAccountDetails,
  saveUserProfileImage,
} from '@/services/doctorService'
import useAuthStore from '@/state/useAuthStore'

const initialState: IDoctorDetails = {
  doctorProfile: {
    patientNo: '',
    firstName: '',
    contactNo: '',
    emailAddress: '',
    lastName: '',
    gender: '',
    birthdate: undefined,
    middleName: '',
    userName: '',
    avatar: '',
    iconUrl: '',
    // For Doctors only
    doctorCode: '',
    nationality: '',
    title: '',
    ptrNumber: '',
    s2Number: '',
    mainSpeciality: '',
    subSpeciality: '',
    others: '',
    prcLicenseExpiry: '',
    prcLicenseExpirationDaysLeft: '',
    phicAccreditationExpiry: '',
    phicAccreditationExpirationDaysLeft: '',
  },
  hasHydrated: false,
}

interface DoctorDetailState {
  setDoctorDetails: (doctorProfile: DoctorDetailsType) => void
  setHasHydrated: (hasHydrated: boolean) => void
  getDoctorDetailApi: () => void
  uploadProfileImage: (file: ProfileImageType, others?: string) => void
  setOthers: (others?: string) => void
  getOthers: () => string
}

const doctorDetailStore = create<IDoctorDetails & DoctorDetailState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setDoctorDetails: doctorProfile =>
        set({
          doctorProfile,
        }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
      getDoctorDetailApi: async () => {
        const response = await getDoctorAccountDetails()

        set(state => {
          const doctorProfile = {
            patientNo: response.patient_No,
            firstName: response.first_Name,
            contactNo: response.contact_No_1,
            emailAddress: response.email_Address,
            lastName: response.last_Name,
            gender: response.gender,
            birthdate: response.birthdate,
            middleName: response.middle_Name,
            userName: response.user_Name,
            avatar: state.doctorProfile?.avatar || '',
            iconUrl: response.iconUrl || '',
            // For Doctors only
            doctorCode: response.doctorCode,
            nationality: response.nationality,
            title: response.title,
            ptrNumber: response.ptrNumber,
            s2Number: response.s2Number,
            mainSpeciality: response.mainSpeciality,
            subSpeciality: response.subSpeciality,
            others: response.others,
            prcLicenseExpiry: response.prcLicenseExpiry,
            prcLicenseExpirationDaysLeft: response.prcLicenseExpirationDaysLeft,
            phicAccreditationExpiry: response.phicAccreditationExpiry,
            phicAccreditationExpirationDaysLeft:
              response.phicAccreditationExpirationDaysLeft,
          }

          return { doctorProfile }
        })
      },
      uploadProfileImage: async (file: ProfileImageType, others?: string) => {
        const { user } = useAuthStore.getState()
        const { data } = await saveUserProfileImage({
          userID: user?.patientId,
          file,
          others,
        })

        set(state => {
          const doctorProfile = data
            ? { ...state.doctorProfile, avatar: data }
            : state.doctorProfile
          return { doctorProfile }
        })
      },
      reset: () => set(initialState),
      setOthers: others =>
        set(state => ({
          doctorProfile: { ...state.doctorProfile, others },
        })),
      getOthers: () => get().doctorProfile.others ?? '',
    }),
    {
      name: 'doctor-details-storage',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)

export default doctorDetailStore
