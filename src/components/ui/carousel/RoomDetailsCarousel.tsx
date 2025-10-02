/*
 * Created Date: January 18th 2025, 5:12:51 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 3:56:32 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import CarouselPager from './CarouselPager'

interface IRoomDetailsCarouselProps {
  imageList: string[]
}

const RoomDetailsCarousel: FC<IRoomDetailsCarouselProps> = ({ imageList }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="flex flex-col gap-2 relative w-full">
      <Carousel
        className="w-full"
        opts={{ loop: true }}
        setActiveIndex={setActiveIndex}>
        <CarouselContent>
          {imageList.map((imageSrc, index) => (
            <CarouselItem
              key={`room-img-${index}`}
              className="flex justify-center">
              <Image
                src={imageSrc}
                alt=""
                width={528}
                height={532}
                loading="lazy"
                className={clsx(
                  'transition-opacity duration-500 ease-in-out w-[528px] h-[532px] object-contain object-center',
                  isLoading ? 'opacity-0' : 'opacity-100',
                )}
                onLoadingComplete={() => setIsLoading(false)}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="-mt-7 z-20">
        <CarouselPager
          pages={imageList.length}
          activeIndex={activeIndex}
          onClick={setActiveIndex}
          size="md"
        />
      </div>
    </div>
  )
}

export default RoomDetailsCarousel
