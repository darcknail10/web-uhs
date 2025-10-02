import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type MutipleRequest = {
  requestNo: string
}

interface UseMultipleRequestState {
  requestingNumbers: MutipleRequest[]
  setRequestingNumber: (requestNo: string) => void
  removeRequestingNumber: (remove?: MutipleRequest) => void
  requestingNumberString: () => string
}

export const useMultipleRequestStore = create<UseMultipleRequestState>()(
  persist(
    (set, get) => ({
      requestingNumbers: [],

      requestingNumberString: () =>
        get()
          .requestingNumbers.map(data => data.requestNo)
          .join(','),

      setRequestingNumber: requestNo =>
        set(state => ({
          requestingNumbers: [...state.requestingNumbers, { requestNo }],
        })),

      removeRequestingNumber: remove =>
        set(state => {
          if (!remove) return { requestingNumbers: [] }
          const targetType =
            typeof remove === 'string' ? remove : remove.requestNo
          return {
            requestingNumbers: state.requestingNumbers.filter(
              prop => prop.requestNo !== targetType,
            ),
          }
        }),
    }),
    {
      name: 'multiple-request-storage',
    },
  ),
)
