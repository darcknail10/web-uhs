/*
 * Created Date: February 7th 2025, 7:25:39 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState: BagStoreStateType = {
  bagItems: [],
  isPharmacyBagLoading: false,
  hasHydrated: false,
}

export const useBagStore = create<BagStoreStateType & BagStoreActionType>()(
  persist(
    (set, get) => ({
      ...initialState,
      setBagItems: (bagItems: BagItemType[]) => set({ bagItems }),
      setPharmacyBagLoading: (isPharmacyBagLoading: boolean) =>
        set({ isPharmacyBagLoading }),
      getSelectedItems: () => get().bagItems.filter(item => item.isSelected),
      deleteSelectedItems: () =>
        set(state => ({
          bagItems: state.bagItems.filter(item => !item.isSelected),
        })),
      resetSelectedItems: () =>
        set(state => ({
          bagItems: state.bagItems.map(item => ({ ...item, selected: false })),
        })),
      resetPharmacyBag: () => set(initialState),
      addItemInBag: (newItem: BagItemType) =>
        set(state => {
          const itemExists = state.bagItems.some(
            item => item.productCode === newItem.productCode,
          )
          if (!itemExists) {
            return { bagItems: [...state.bagItems, newItem] }
          }
          return state
        }),
      updateItemInBag: (id: string, quantity: number) =>
        set(state => ({
          bagItems: state.bagItems.map(item =>
            item.productCode === id
              ? { ...item, quantity, subTotal: quantity * (item.price ?? 0) }
              : item,
          ),
        })),
      removeItemInBag: (ids: string[]) =>
        set(state => ({
          bagItems: state.bagItems.filter(
            item => !ids.includes(item.productCode!),
          ),
        })),
      setHasHydrated: (hasHydrated: boolean) => set({ hasHydrated }),
    }),
    {
      name: 'bag-items-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)
