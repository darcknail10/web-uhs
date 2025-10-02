/*
 * Created Date: January 17th 2025, 6:31:20 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 12th 2025, 9:34:23 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import RoomDetailsCarousel from '@/components/ui/carousel/RoomDetailsCarousel'
import DoorIcon from '@/public/icons/door.svg'
import { getRoomDetails } from '@/services/roomsService'
import { DIRECTORY_LIST, PAGE_URL } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

const RoomDetailsPage: React.FC = () => {
  const router: NextRouter = useRouter()
  const [roomDescription, setRoomDescription] = useState<string>('')
  const [roomPrice, setRoomPrice] = useState<number>(0)
  const [amenities, setAmenities] = useState<string[]>([])
  const [roomPictureList, setRoomPictureList] = useState<string[]>([])
  const [id, setId] = useState<string>('')
  const [isFromTransactionPage, setIsFromTransactionPage] =
    useState<boolean>(false)

  useEffect(() => {
    const fetchData = async (id: string) => {
      const { description, price, amenities, roomPictures } =
        await getRoomDetails(id)
      setRoomDescription(description)
      setRoomPrice(price)
      setAmenities([...amenities])
      setRoomPictureList([...roomPictures])
    }

    if (router.isReady) {
      const { id: roomId, from } = router.query
      fetchData(roomId as string)
      setId(roomId as string)
      setIsFromTransactionPage(from === 'transaction')
    }
  }, [router.isReady])

  return (
    <ContentContainer
      title={DIRECTORY_LIST.ROOMS}
      hasTitleButton={false}
      className="max-w-[560px]"
      contentClassName="p-4 pb-7 gap-4 rounded-none"
      isBackHidden={isFromTransactionPage}>
      <RoomDetailsCarousel imageList={roomPictureList} />
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="h3-bold">{roomDescription}</h3>
          <p className="body-regular text-secondary">
            {formatAmount(roomPrice)}
          </p>
        </div>
        <div className="flex flex-row gap-3 items-start">
          <Image src={DoorIcon} alt="" />
          <div className="flex flex-col gap-2">
            <h6 className="h6-bold">Amenities</h6>
            <ul className="list-disc list-outside marker:text-primary pl-4 body-regular">
              {amenities.map((amenity: string) => (
                <li key={`amenity-${amenity}`}>{amenity}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {!isFromTransactionPage && (
        <Button
          className="font-poppins-bold normal-case h-12 mt-4 w-full"
          onClick={() => router.push(`${PAGE_URL.DTR_ADMISSION}?roomId=${id}`)}>
          Create a DTR Admission Request
        </Button>
      )}
    </ContentContainer>
  )
}

export default RoomDetailsPage
