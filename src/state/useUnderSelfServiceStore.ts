import { create } from 'zustand'

type Option = {
  label: string
  value: string
}

interface useUnderSelfServiceState {
  selectedRequestingDoctor: Option
  setSelectedRequestingDoctor: (doctor: Option) => void
  removeSelectedRequestingDoctor: () => void

  inputWalkInDoctor: string
  setInputWalkInDoctor: (doctor: string) => void
  removeInputWalkInDoctor: () => void

  inputValue: string
  setInputValue: (data: string) => void
  removeInputValue: () => void

  inputValueImpression: string
  setInputValueImpression: (data: string) => void
  removeInputValueImpression: () => void
}

export const useUnderSelfServiceStore = create<useUnderSelfServiceState>(
  set => ({
    selectedRequestingDoctor: { label: '', value: '' },
    setSelectedRequestingDoctor: doctor =>
      set({ selectedRequestingDoctor: doctor }),
    removeSelectedRequestingDoctor: () =>
      set({ selectedRequestingDoctor: { label: '', value: '' } }),

    inputWalkInDoctor: '',
    setInputWalkInDoctor: doctor => set({ inputWalkInDoctor: doctor }),
    removeInputWalkInDoctor: () => set({ inputWalkInDoctor: '' }),

    inputValue: '',
    setInputValue: data => set({ inputValue: data }),
    removeInputValue: () => set({ inputValue: '' }),

    inputValueImpression: '',
    setInputValueImpression: data => set({ inputValueImpression: data }),
    removeInputValueImpression: () => set({ inputValueImpression: '' }),
  }),
)
