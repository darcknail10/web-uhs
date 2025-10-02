/*
 * Created Date: February 7th 2025, 7:25:39 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PROCEDURE_TYPE } from '@/utils/fixtures'

const initialState: DxBagItemType & DxBagStoreType = {
  walkInOrders: [],
  appointmentOrders: [],
  total: 0,
  requestingDrCode: '',
  requestingDrName: '',
  walkInDrCode: '',
  walkInDrName: '',
  prescriptionFiles: [],
  hasUploadedRxFiles: false,
  userId: '',
  location: '',
  appointmentDate: '',
  appointmentTimeSlot: '',
  isDxBagLoading: false,
  lastDxBagUpdated: new Date(),
  hasHydrated: false,
}

export const useDxBagStore = create<
  DxBagItemType & DxBagStoreActionType & DxBagStoreType
>()(
  persist(
    set => ({
      ...initialState,
      setDxBagItems: (dxBag: DxBagItemType) => {
        set(state => ({ ...state, ...dxBag }))
      },
      setWalkinApptDate: (appointmentDate?: string) => set({ appointmentDate }),
      setWalkinApptTimeSlot: (appointmentTimeSlot?: string) =>
        set({ appointmentTimeSlot }),
      setWithApptOrderDate: (
        newDate: string | undefined,
        productCode: string,
      ) =>
        set(state => ({
          appointmentOrders: state.appointmentOrders.map(order =>
            order.productCode === productCode
              ? { ...order, appointmentDate: newDate }
              : order,
          ),
        })),
      setWithApptOrderTimeSlot: (productCode: string, timeSlot?: string) =>
        set(state => ({
          appointmentOrders: state.appointmentOrders.map(order =>
            order.productCode === productCode
              ? { ...order, appointmentTimeSlot: timeSlot }
              : order,
          ),
        })),
      setDxBagLoading: (isDxBagLoading: boolean) => set({ isDxBagLoading }),
      setDxBagLastUpdated: (lastDxBagUpdated: Date) =>
        set({ lastDxBagUpdated }),
      updateDxOrderById: (updatedOrder: DxOrderType, type: string) => {
        set(state => {
          const updateOrders = (orders: DxOrderType[]) =>
            orders.map(order =>
              order.productCode === updatedOrder.productCode
                ? updatedOrder
                : order,
            )

          return type === PROCEDURE_TYPE.WALKIN
            ? { walkInOrders: updateOrders(state.walkInOrders) }
            : { appointmentOrders: updateOrders(state.appointmentOrders) }
        })
      },
      deleteSelectedItems: () =>
        set(state => ({
          walkInOrders: state.walkInOrders.filter(item => !item.isSelected),
          appointmentOrders: state.appointmentOrders.filter(
            item => !item.isSelected,
          ),
        })),
      resetDxBag: () => set(initialState),
      setHasHydrated: (hasHydrated: boolean) => set({ hasHydrated }),
    }),
    {
      name: 'dx-bag-items-store',
      onRehydrateStorage: () => {
        return state => {
          state?.setHasHydrated(true)
        }
      },
    },
  ),
)
