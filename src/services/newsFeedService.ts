/*
 * Created Date: July 22nd 2025, 3:40:33 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 22nd 2025, 3:46:28 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const api: AxiosInstance = apiConnector.api

export const getNewsFeedList =
  async (): Promise<GetNewsFeedListDataResponseType> => {
    try {
      const { data } = await api.get(ENDPOINT.NEWSFEED)
      return data
    } catch (error: unknown) {
      console.error(
        'Get News Feed List error:',
        error instanceof Error ? error.message : error,
      )
      return {
        data: [],
        message: 'Get News Feed List data unsuccessful',
        is_ok: false,
      }
    }
  }
