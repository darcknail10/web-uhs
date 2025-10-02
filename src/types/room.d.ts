/*
 * Created Date: January 26th 2025, 1:34:47 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 19th 2025, 12:30:44 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

type RoomType = {
  id: number
  roomType: string
  pricePerNight: number
  roomPicture: string
}

type GetRoomsDetailsType = {
  description: string
  price: number
  roomId: number
  roomPicture: string
  siteId: string
}

interface GetRoomsResponseType extends PaginationDetailsType {
  data: GetRoomsDetailsType[]
}

interface GetRoomDetailsResponseType {
  description: string
  price: number
  amenities: string[]
  roomPictures: string[]
}

interface GetRoomImagesType {
  roomId: number
  roomPictures: string
  roomPictureId: number
}
