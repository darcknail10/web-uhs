/*
 * Created Date: January 14th 2025, 3:01:17 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: January 16th 2025, 2:02:24 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import { LoaderCircle } from 'lucide-react'
import Webcam from 'react-webcam'
import { Button } from '@/components/ui/button'

interface IProps {
  onSave: (_image: string) => void
}

const Camera = ({ onSave }: IProps) => {
  const webcamRef = useRef<Webcam>(null)
  const [image, setImage] = useState<null | undefined | string>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRetake, setIsRetake] = useState(true)

  const capture = () => {
    if (webcamRef) {
      const imageSrc = webcamRef?.current?.getScreenshot()
      setIsRetake(false)
      setImage(imageSrc)
    }
  }

  const onCameraLoad = () => {
    setIsLoading(false)
  }

  return (
    <div>
      {isLoading && (
        <div className="flex items-center justify-center w-[370px] h-72 bg-gray-100 rounded-lg">
          <LoaderCircle className="animate-spin w-12 h-12" />
        </div>
      )}
      <Webcam
        onUserMedia={onCameraLoad}
        videoConstraints={{ height: 900, width: 900 }}
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        className={`w-full max-w-md rounded-lg shadow ${isLoading || !isRetake ? 'hidden' : ''}`}
      />
      {image && (
        <Image
          width={200}
          height={200}
          src={image}
          alt="Captured"
          className="w-full max-w-md rounded-lg shadow"
        />
      )}
      <div className="flex tems-center justify-center space-x-4">
        {!image ? (
          <Button onClick={capture} className="mt-2 w-[120px] text-white">
            Take a Picture
          </Button>
        ) : (
          <>
            <Button
              onClick={() => {
                setIsRetake(true)
                setImage(null)
              }}
              className="bg-red-500 mt-2 text-white px-4 py-2">
              Retake
            </Button>
            <Button
              onClick={() => onSave(image)}
              className="mt-2 text-white px-4 py-2">
              Save
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

export default Camera
