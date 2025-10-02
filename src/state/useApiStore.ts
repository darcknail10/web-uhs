/*
 * Created Date: January 14th 2025, 11:20:51 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 14th 2025, 11:26:59 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useApiStore = create<ApiStoreStateType & ApiStoreActionType>()(
  persist(
    set => ({
      requests: {},
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setRequest: (key: string, data: any) =>
        set(state => ({
          requests: { ...state.requests, [key]: data },
        })),
      clearRequest: (key: string) =>
        set(state => {
          const updatedRequests = { ...state.requests }
          delete updatedRequests[key]
          return { requests: updatedRequests }
        }),
    }),
    {
      name: 'api-store',
    },
  ),
)
