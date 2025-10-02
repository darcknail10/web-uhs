/*
 * Created Date: July 16th 2025, 1:10:59 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 13th 2025, 9:46:13 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import PDFViewer from '@/components/ui/pdf-viewer'
import {
  DISCHARGE_INSTRUCTION_MESSAGES,
  FINAL_DX_MED_CERT_STATUS,
} from '@/fixtures/doki'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import ImageViewer from '../image-viewer'

interface IMedicalCertificateModal {
  open: boolean
  onOpenChange: () => void
  onSignAndApprove: () => void
  onOpenRevisionModal: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  status: string
  reOpenFromApproval?: boolean
  admission_no: string
  discharge_no: string
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
}

const MedicalCertificateModal: FC<IMedicalCertificateModal> = ({
  open,
  onOpenChange,
  onSignAndApprove,
  onOpenRevisionModal,
  defaultOpen,
  modal,
  title,
  status,
  reOpenFromApproval,
  imagePreview,
  imageWidth,
  imageHeight,
}) => {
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
  }, [imagePreview, imageWidth, imageHeight])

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
          <DialogTitle className="pb-2">{title || ''}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-10">{previewNode}</div>
        <DialogFooter>
          <div className="flex flex-col items-center space-y-4 w-full">
            <p className="self-start text-left text-sm text-textSecondary">
              {DISCHARGE_INSTRUCTION_MESSAGES.DISCHARGE_DATE_DISCLAIMER}
            </p>
            {[
              FINAL_DX_MED_CERT_STATUS.FOR_APPROVAL,
              FINAL_DX_MED_CERT_STATUS.RESI_APPROVED,
            ].includes(status) && (
              <div className="flex flex-row space-x-2 w-full">
                <Button
                  className="w-full rounded-xl normal-case font-extrabold"
                  onClick={() => onSignAndApprove?.()}>
                  Sign and Approve
                </Button>
                <Button
                  className="w-full rounded-xl bg-yellow-400 hover:bg-yellow-400 text-textSecondary normal-case font-extrabold"
                  onClick={() => onOpenRevisionModal?.()}>
                  Send for Revision
                </Button>
              </div>
            )}
            {status === FINAL_DX_MED_CERT_STATUS.APPROVED &&
              reOpenFromApproval && (
                <div className="flex flex-row space-x-2 w-full">
                  <Button
                    className="w-full rounded-xl normal-case font-extrabold"
                    onClick={() => onSignAndApprove?.()}>
                    Redo Sign and Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full rounded-xl normal-case text-textPrimary font-extrabold"
                    onClick={onOpenChange}>
                    Close
                  </Button>
                </div>
              )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default MedicalCertificateModal
