import React, { FC, ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import PDFViewer from '@/components/ui/pdf-viewer'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'
import ImageViewer from '../image-viewer'

interface IMedicalAbstractModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
  onClick: () => void
  onClickReturnForRevision: () => void
  onClickViewHistory: () => void
  maStatus: string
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
const MedicalAbstractModal: FC<IMedicalAbstractModal> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  imagePreview,
  onClick,
  onClickReturnForRevision,
  onClickViewHistory,
  imageWidth,
  imageHeight,
  maStatus,
}) => {
  const handleApproveRevoke = () => {
    onClick()
  }

  const handleReturnForRevision = () => {
    onClickReturnForRevision()
  }

  const handleViewHistory = () => {
    onClickViewHistory()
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
        <div className="text-sm">
          <p>
            Disclaimer: Discharge Date will be displayed once Discharge Notice
            is saved in HIS.
          </p>
        </div>
        <div className={clsx('flex gap-2')}>
          {maStatus === 'F' ? (
            <>
              <Button
                className={clsx('dialog-btn bg-primaryIcon w-full text-md')}
                onClick={handleApproveRevoke}>
                Approve Medical Abstract
              </Button>
              <Button
                className={clsx(
                  'dialog-btn w-full text-md',
                  'medical-abstract-revoke-btn',
                )}
                onClick={handleReturnForRevision}>
                Return for Revision
              </Button>
            </>
          ) : (
            <Button
              className={clsx(
                'dialog-btn w-full text-md',
                'medical-abstract-revoke-btn',
              )}
              onClick={handleApproveRevoke}>
              Revoke Medical Abstract
            </Button>
          )}
        </div>
        <div className="text-center">
          <Button
            variant="plain"
            onClick={handleViewHistory}
            className="text-primary text-sm normal-case font-semibold">
            View Revision Note History
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MedicalAbstractModal
