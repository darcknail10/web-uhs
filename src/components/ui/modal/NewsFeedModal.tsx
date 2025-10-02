/*
 * Created Date: July 23rd 2025, 11:11:23 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 20th 2025, 1:16:16 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import PDFViewer from '@/components/ui/pdf-viewer'
import ZoomIn from '@/public/icons/zoom-in.svg'
import ZoomOut from '@/public/icons/zoom-out.svg'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'
import ImageViewer from '../image-viewer'

interface INewsFeedModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  note: string
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
}

const NewsFeedModal: FC<INewsFeedModal> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  note,
  imagePreview,
  imageWidth,
  imageHeight,
}) => {
  const [scale, setScale] = useState<number>(1.0)
  const [zoomIcon, setZoomIcon] = useState<string>(ZoomIn)
  const [previewNode, setPreviewNode] = useState<ReactNode>(<SkeletonCard />)

  useEffect(() => {
    const generatePreview = async () => {
      if (!imagePreview) {
        setPreviewNode(<SkeletonCard />)
        return
      }

      if (typeof imagePreview === 'string') {
        if (imagePreview.includes('.pdf')) {
          setPreviewNode(<PDFViewer file={imagePreview} />)
        } else {
          setPreviewNode(
            <Image
              src={imagePreview}
              alt=""
              width={imageWidth}
              height={imageHeight}
            />,
          )
        }
        return
      }

      if (imagePreview instanceof Blob) {
        if (imagePreview.type === 'application/pdf') {
          setPreviewNode(<PDFViewer file={imagePreview} />)
        } else if (await isHeicImage(imagePreview)) {
          const file: File = new File([imagePreview], 'temp.heic', {
            type: imagePreview.type,
            lastModified: Date.now(),
          })
          const jpegBlob: File = await convertHeicToJpeg(file)
          setPreviewNode(
            <ImageViewer
              imageUrl={URL.createObjectURL(jpegBlob)}
              imageHeight={imageHeight ?? 300}
              imageWidth={imageWidth ?? 600}
            />,
          )
        } else {
          setPreviewNode(
            <ImageViewer
              imageUrl={URL.createObjectURL(imagePreview)}
              imageHeight={imageHeight ?? 300}
              imageWidth={imageWidth ?? 600}
            />,
          )
        }
      }
    }

    generatePreview()
  }, [imagePreview, imageWidth, imageHeight, scale, zoomIcon])

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        onInteractOutside={e => e.preventDefault()}
        onEscapeKeyDown={e => e.preventDefault}
        className="flex flex-col max-w-[700px] max-h-[700px] gap-4 bg-white overflow-hidden">
        <DialogHeader className="flex items-start justify-between">
          <DialogTitle
            className={clsx('pb-2 whitespace-pre-line break-words pr-8', {
              hidden: !title,
            })}>
            {title}
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-auto inline-block">
          <div
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}>
            {previewNode}
          </div>

          <div className="w-full self-start">
            <hr className="my-2 border-t border-border" />
            <div
              className="
                text-xs text-textTertiary
                [&_*]:text-xs [&_*]:text-textTertiary
                [&_*]:font-normal
                [&_h1]:!font-normal [&_h2]:!font-normal [&_h3]:!font-normal
                [&_h4]:!font-normal [&_h5]:!font-normal [&_h6]:!font-normal
                [&_ul]:list-none [&_ul]:pl-0 [&_li]:pl-0
              "
              dangerouslySetInnerHTML={{ __html: note }}
            />
          </div>
        </div>
        <div className="absolute flex bottom-12 right-12 w-[60px] h-[60px] bg-grey-500 rounded-md items-center justify-center z-50">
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
      </DialogContent>
    </Dialog>
  )
}

export default NewsFeedModal
