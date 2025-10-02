/*
 * Created Date: January 17th 2025, 12:09:09 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 19th 2025, 11:43:16 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC } from 'react'
import { NextRouter, useRouter } from 'next/router'
import RoomListCard from '@/components/ui/card/RoomListCard'
import { PAGE_URL } from '@/utils/fixtures'

interface ISearchRoomListProps {
  data: RoomType[]
}

const SearchRoomList: FC<ISearchRoomListProps> = ({ data }) => {
  const router: NextRouter = useRouter()

  return (
    <div className="search-list-grid">
      {data.map(room => {
        const { id, roomType, pricePerNight, roomPicture } = room

        const handleClick = () => {
          router.push(`${PAGE_URL.ROOMS}/${id}`)
        }

        return (
          <RoomListCard
            key={`room-list-${id}`}
            roomImage={roomPicture}
            roomType={roomType}
            pricePerNight={pricePerNight}
            onClick={handleClick}
          />
        )
      })}
    </div>
  )
}

export default SearchRoomList
