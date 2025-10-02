/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 26th 2025, 12:26:11 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:55:20 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getRooms = async ({
  filters,
  sortings,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetRoomsResponseType> => {
  try {
    const { data } = await api.post(endpoints.ROOMS, {
      filters,
      sortings,
      pagination,
    })

    const roomsData = data?.data?.map((item: GetRoomsDetailsType) => {
      const { description, price, roomId, roomPicture, siteId } = item
      return {
        description,
        price,
        roomId,
        roomPicture,
        siteId,
      }
    })

    const {
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasPreviousPage,
      hasNextPage,
    } = data

    return {
      data: roomsData,
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasPreviousPage,
      hasNextPage,
    }
  } catch (error: any) {
    console.error('Get Rooms error: ', error?.message ?? 'An error occurred')
    return {
      data: [],
      totalRecords: 0,
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    }
  }
}

export const getRoomDetails = async (
  roomId: string,
): Promise<GetRoomDetailsResponseType> => {
  try {
    const { data } = await api.post(`${endpoints.ROOMS}/${roomId}`)
    const { description, price, amenities, roomPictures } = data.data

    return {
      description,
      price,
      amenities: amenities.map(
        (amenity: { description: string }) => amenity.description,
      ),
      roomPictures: roomPictures.map(
        (roomImg: { roomPicture: string }) => roomImg.roomPicture,
      ),
    }
  } catch (error: any) {
    console.error(
      'Get Rooms Amenities error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      description: '',
      price: 0,
      amenities: [],
      roomPictures: [],
    }
  }
}
