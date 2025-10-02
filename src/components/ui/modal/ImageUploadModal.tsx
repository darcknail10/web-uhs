/*
 * Created Date: January 15th 2025, 1:51:39 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 2nd 2025, 5:50:33 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC } from 'react'
import Image from 'next/image'
import { Label } from '@/components/ui/label'
import selectLibrary from '@/public/images/browse-file.svg'
import takePhoto from '@/public/images/take-photo.svg'
import { IMAGE_EXTENSIONS } from '@/utils/fixtures'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'

const UploadImageModal: FC<ImageUploadModalProps> = ({
  title = 'Upload Photo',
  description = undefined,
  open,
  onOpenChange,
  defaultOpen,
  modal,
  onTakePhoto,
  onUploadPhoto,
  allowedFormats,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[484px] gap-4 bg-white">
        <DialogHeader>
          <DialogTitle className="text-[20px]">{title}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-10">
          <Label className="text-[16px] text-[#848CA3]">
            Max file size (5mb) <br />
            {description || `Accepted File format (${allowedFormats})`}
          </Label>
          <div className="flex justify-around">
            {allowedFormats
              .split(', ')
              .some((ext: string) =>
                IMAGE_EXTENSIONS.includes(ext as FileUploadMediaExtensionType),
              ) && (
              <div
                onClick={onTakePhoto}
                className="relative w-44 h-44 rounded-full border-4 border-white overflow-hidden">
                <Image
                  src={takePhoto}
                  alt="take photo"
                  priority
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            )}
            <div
              onClick={onUploadPhoto}
              className="relative w-44 h-44 rounded-full border-4 border-white overflow-hidden">
              <Image
                src={selectLibrary}
                alt="select library"
                priority
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default UploadImageModal
