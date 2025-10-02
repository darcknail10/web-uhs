import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PROCEDURE_TYPE } from '@/utils/fixtures'

const initialState: AdminDxBookingStoreDataType = {
  patient: {
    patientName: '',
    patientNo: '',
    birthday: '',
    mobileNumber: '',
  },
  walkInBooking: {
    type: PROCEDURE_TYPE.WALKIN,
    requestingDrCode: '',
    requestingDoctorName: '',
    site: '',
    siteCode: '',
    appointmentDate: '',
    timeSlot: '',
    dxServices: [],
  },
  withAppointmentBooking: {
    type: PROCEDURE_TYPE.APPOINTMENT,
    requestingDoctorName: '',
    requestingDrCode: '',
    site: '',
    siteCode: '',
    dxServices: [],
  },
  hasHydrated: false,
}

export const useAdminDxBookingStore = create<
  AdminDxBookingStoreDataType & AdminDxBookingActionType
>()(
  persist(
    set => ({
      ...initialState,
      setAdminDxBookingItems: (items: AdminDxBookingStoreDataType) => {
        set(state => ({ ...state, ...items }))
      },
      setAdminBookingPatientDetails: (
        patient: GetPatientDirectoryDetailsType,
      ) => {
        set({ patient })
      },
      // Collection of all Walk-In items
      setAdminDxWalkInBookingItems: (
        service: AdminDxWalkInBookingServiceType,
      ) => {
        set(state => {
          const merged = [
            ...(state.walkInBooking.dxServices || []),
            ...(service.dxServices || []),
          ]
          const dxServices = Array.from(
            new Map(merged.map(s => [s.serviceCode, s])).values(),
          )

          return {
            ...state,
            walkInBooking: {
              ...state.walkInBooking,
              ...service,
              dxServices,
            },
          }
        })
      },
      // Collection of all With-Appointment items
      setAdminDxWithApptBookingItems: (
        service: AdminDxWithApptBookingServiceType,
      ) => {
        set(state => {
          const merged = [
            ...(state.withAppointmentBooking.dxServices || []),
            ...(service.dxServices || []),
          ]
          const dxServices = Array.from(
            new Map(merged.map(s => [s.serviceCode, s])).values(),
          )

          return {
            ...state,
            withAppointmentBooking: {
              ...state.withAppointmentBooking,
              ...service,
              dxServices,
            },
          }
        })
      },
      updateAdminDxWalkInItem: (
        date: string,
        timeSlot: string,
        service: WalkInDxBookedServiceType,
      ) => {
        set(state => {
          const updatedItems = state.walkInBooking.dxServices.map(item =>
            item.index === service.index ? { ...service } : item,
          )
          return {
            ...state,
            walkInBooking: {
              ...state.walkInBooking,
              dxServices: updatedItems,
              appointmentDate: date,
              timeSlot: timeSlot,
            },
          }
        })
      },
      updateAdminDxWithApptItem: (
        date: string,
        timeSlot: string,
        service: WithApptDxBookedServiceType,
      ) => {
        set(state => {
          const updatedItems = state.withAppointmentBooking.dxServices.map(
            item =>
              item.index === service.index
                ? {
                    ...service,
                    appointmentDate: date,
                    timeSlot: timeSlot,
                  }
                : item,
          )

          return {
            ...state,
            withAppointmentBooking: {
              ...state.withAppointmentBooking,
              dxServices: updatedItems,
            },
          }
        })
      },

      // Remove walkin item
      removeAdminDxWalkInItem: (serviceCode: string) =>
        set(state => {
          const filteredDxServices = state.walkInBooking.dxServices.filter(
            item => item.serviceCode !== serviceCode,
          )
          const shouldReset = filteredDxServices.length === 0

          if (shouldReset) {
            return {
              walkInBooking: { ...initialState.walkInBooking },
            }
          }
          return {
            walkInBooking: {
              ...state.walkInBooking,
              dxServices: filteredDxServices,
            },
          }
        }),

      // Remove walkin item
      removeAdminDxWithApptItem: (serviceCode: string) =>
        set(state => {
          const filteredDxServices =
            state.withAppointmentBooking.dxServices.filter(
              item => item.serviceCode !== serviceCode,
            )

          const shouldReset = filteredDxServices.length === 0
          if (shouldReset) {
            return {
              withAppointmentBooking: {
                ...initialState.withAppointmentBooking,
              },
            }
          }
          return {
            withAppointmentBooking: {
              ...state.withAppointmentBooking,
              dxServices: filteredDxServices,
            },
          }
        }),
      resetAdminDxItems: () => {
        set(state => ({
          ...state,
          patient: { ...initialState.patient },
          walkInBooking: { ...initialState.walkInBooking },
          withAppointmentBooking: { ...initialState.withAppointmentBooking },
        }))
      },
      // Reset items collection of Walk-In
      resetAdminDxWalkInBookingItems: () => {
        set(state => ({
          ...state,
          walkInBooking: { ...initialState.walkInBooking },
        }))
      },
      setHasHydrated: (hasHydrated: boolean) => set({ hasHydrated }),
    }),
    {
      name: 'admin-dx-booking-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)
