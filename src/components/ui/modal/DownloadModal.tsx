/*
 * Created Date: January 26th 2025, 1:45:01 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 20th 2025, 11:48:54 am
 * Modified By: Mel Ledesma (msledesma@yondu.com)
 */

import React, { FC, ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import PDFViewer from '@/components/ui/pdf-viewer'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import ImageViewer from '../image-viewer'

interface IDownloadModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
  onClickDownload?: () => void
}

const generateImagePreview = (
  imagePreview: string | Blob | null | undefined,
  imageWidth?: number,
  imageHeight?: number,
): ReactNode => {
  if (!imagePreview) {
    return <SkeletonCard />
  }

  if (typeof imagePreview === 'string') {
    if (imagePreview.includes('.pdf')) {
      return <PDFViewer file={imagePreview} />
    }
    return (
      <Image
        src={imagePreview}
        alt=""
        width={imageWidth}
        height={imageHeight}
      />
    )
  }

  if (typeof imagePreview === 'object' && imagePreview instanceof Blob) {
    if (imagePreview.type === 'application/pdf') {
      return <PDFViewer file={imagePreview} />
    }

    return isHeicImage(imagePreview).then(bool => {
      if (bool) {
        const file = new File([imagePreview], 'temp.heic', {
          type: imagePreview.type,
          lastModified: Date.now(),
        })
        return convertHeicToJpeg(file).then(jpegBlob => {
          return (
            <ImageViewer
              imageUrl={URL.createObjectURL(jpegBlob)}
              imageHeight={imageHeight ?? 300}
              imageWidth={imageWidth ?? 600}
            />
          )
        })
      } else {
        return (
          <ImageViewer
            imageUrl={URL.createObjectURL(imagePreview)}
            imageHeight={imageHeight ?? 300}
            imageWidth={imageWidth ?? 600}
          />
        )
      }
    })
  }

  return <PDFViewer file={URL.createObjectURL(imagePreview as Blob)} />
}
const DownloadModal: FC<IDownloadModal> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  imagePreview,
  onClickDownload,
  imageWidth,
  imageHeight,
}) => {
  const handleOnClickDownload = () => {
    if (onClickDownload) {
      onClickDownload()
    } else {
      if (!imagePreview || typeof imagePreview === 'string') return

      const url = URL.createObjectURL(imagePreview)

      const link = document.createElement('a')
      link.href = url
      link.download = `download.pdf`
      document.body.appendChild(link)

      link.click()

      URL.revokeObjectURL(url)
      document.body.removeChild(link)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[700px] gap-4 bg-white">
        <DialogHeader>
          <DialogTitle className="pb-2">{title || ''}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-10">
          {generateImagePreview(imagePreview, imageWidth, imageHeight)}
        </div>
        <DialogFooter className="flex sm:justify-center items-center w-full">
          <Button
            size="icon"
            className="w-[311px] h-7 normal-case rounded-full"
            onClick={handleOnClickDownload}>
            Download File
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DownloadModal
