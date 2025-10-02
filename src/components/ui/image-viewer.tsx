/*
 * Created Date: February 25th 2025, 6:01:26 pm
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: June 20th 2025, 11:49:31 am
 * Modified By: Mel Ledesma (msledesma@yondu.com)
 */
import React, { useState } from 'react'
import Image from 'next/image'
import ZoomIn from '@/public/icons/zoom-in.svg'
import ZoomOut from '@/public/icons/zoom-out.svg'

type PropsType = {
  imageUrl: string
  imageWidth: number
  imageHeight: number
}

const ImageViewer = ({
  imageUrl,
  imageHeight,
  imageWidth,
}: PropsType): React.ReactNode | null => {
  const [scale, setScale] = useState(1.0)
  const [zoomIcon, setZoomIcon] = useState(ZoomIn)

  return (
    <div className="relative">
      <div className="w-full h-[500px] overflow-auto border border-stroke">
        <div
          className="inline-block"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}>
          <Image
            src={imageUrl}
            alt={imageUrl}
            width={imageWidth}
            height={imageHeight}
            objectFit="contain"
            unoptimized
          />
        </div>
      </div>

      <div className="absolute flex bottom-6 right-4 w-[60px] h-[60px] bg-grey-500 rounded-md items-center justify-center z-50">
        <Image
          src={zoomIcon}
          alt="zoom-in-icon"
          width={32}
          height={32}
          onClick={() => {
            if (zoomIcon === ZoomIn) {
              setScale(scale + 0.3)
              setZoomIcon(ZoomOut)
            } else {
              setScale(scale - 0.3)
              setZoomIcon(ZoomIn)
            }
          }}
        />
      </div>
    </div>
  )
}

export default ImageViewer
