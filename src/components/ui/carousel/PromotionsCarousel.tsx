/*
 * Created Date: January 17th 2025, 11:41:36 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: September 18th 2025, 1:21:47 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { constants } from '@/lib/constants'

import CarouselPager from './CarouselPager'

const PromotionsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const plugin = useRef(
    Autoplay({ stopOnMouseEnter: true, playOnInit: true, delay: 5000 }),
  )

  const banners = [
    `${constants.FD_CACHE_URL}/ASSETS/banner1.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner2.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner3.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner4.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner5.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner6.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner7.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner8.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner9.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner10.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner11.jpg`,
    `${constants.FD_CACHE_URL}/ASSETS/banner12.jpg`,
  ]

  return (
    <div className="flex flex-col gap-2 relative w-full max-w-4xl mx-auto">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseLeave={() => plugin.current.play(false)}
        opts={{ loop: true }}
        setActiveIndex={setActiveIndex}>
        <CarouselContent>
          {banners.map((banner, index) => (
            <CarouselItem key={index}>
              <Image
                src={banner}
                alt={`banner image ${index}`}
                width={1115}
                height={482}
                style={{ width: '100%', height: '100%' }}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-800/50 text-white rounded-full flex items-center justify-center z-10">
          <CarouselPrevious
            style={{ position: 'absolute', left: '4px', zIndex: '1' }}
          />
        </button>

        <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-800/50 text-white rounded-full flex items-center justify-center z-10">
          <CarouselNext
            style={{
              position: 'absolute',
              left: '10%',
              bottom: '200px',
              zIndex: '1',
            }}
          />
        </button>
      </Carousel>
      <CarouselPager
        pages={banners.length}
        activeIndex={activeIndex}
        onClick={setActiveIndex}
      />
    </div>
  )
}

export default PromotionsCarousel
