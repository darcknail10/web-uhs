/*
 * Created Date: July 21st 2025, 1:45:47 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 18th 2025, 4:06:09 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { capitalize } from 'lodash'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import PDFViewer from '@/components/ui/pdf-viewer'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import ImageViewer from '../image-viewer'

interface IHistoricalDischargeInstuctionModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  lastName: string
  firstName: string
  middleName: string
  dischargedDate: string | null
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
}

const HistoricalDischargeInstructionModal: FC<
  IHistoricalDischargeInstuctionModal
> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  lastName,
  firstName,
  middleName,
  dischargedDate,
  imagePreview,
  imageWidth,
  imageHeight,
}) => {
  const [previewNode, setPreviewNode] = useState<ReactNode>(<SkeletonCard />)

  useEffect(() => {
    const generatePreview = async () => {
      if (!imagePreview) {
        setPreviewNode(
          <div className="flex flex-col items-center justify-center h-[500px]">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>,
        )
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
  }, [imagePreview, imageWidth, imageHeight])

  const handleOnClickDownload = () => {
    if (!imagePreview || typeof imagePreview === 'string') return

    const fileName = `Discharge Ins - ${lastName}, ${capitalize(firstName)} ${capitalize(middleName)}_Date of Discharge ${formatDateTime(new Date(dischargedDate ?? ''), DATETIME_FORMAT.MONTHDAYYEAR)}.pdf`

    const url = URL.createObjectURL(imagePreview)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)

    link.click()

    URL.revokeObjectURL(url)
    document.body.removeChild(link)
  }

  const isPreviewLoading = !imagePreview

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
        className="flex flex-col max-w-[700px] gap-4 bg-white">
        <DialogHeader>
          <DialogTitle className="pb-2">
            {title || 'Historical Discharge Instructions'}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-10">{previewNode}</div>
        <DialogFooter>
          <div className="flex flex-col items-center space-y-4 w-full">
            <Button
              className="w-full h-7 rounded-full normal-case font-extrabold"
              onClick={handleOnClickDownload}
              disabled={isPreviewLoading}>
              Download File
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default HistoricalDischargeInstructionModal
