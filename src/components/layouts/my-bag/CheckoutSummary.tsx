/*
 * Created Date: February 5th 2025, 2:01:30 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: June 24th 2025, 10:52:06 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import UploadImageModal from '@/components/ui/modal/ImageUploadModal'
import WebCamModal from '@/components/ui/webCamera/WebCameraModal'
import DeleteIcon from '@/public/icons/close-red.svg'
import OnErrorPlaceholder from '@/public/icons/diagnostics/preparation.svg'
import PaperClipIcon from '@/public/icons/paper-clip.svg'
import RetryIcon from '@/public/icons/retry-icon.svg'
import {
  ALLOWED_FILE_FORMAT,
  COLOR_CODE,
  FILE_MIME_TYPES,
  IMAGE_MIME_TYPES,
  INVALID_FILE_FORMAT_ERROR_MESSAGE,
} from '@/utils/fixtures'
import { base64toFile } from '@/utils/stringHelper'

import ContentContainer from '../ContentContainer'
import OrderSummary from '../pharmacy/OrderSummary'

import PrescriptionErrorMessage from './PrescriptionErrorMessage'

interface ICheckoutSummaryProps {
  orderSummary: CheckoutItemType
  disableCheckout: boolean
  onCheckout: () => void
  onFileSelect: (_files: PrescriptionFileType[]) => void
}

const CheckoutSummary: FC<ICheckoutSummaryProps> = ({
  orderSummary,
  disableCheckout,
  onCheckout,
  onFileSelect,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false)
  const [fileRetryIndex, setFileRetryIndex] = useState<number | null>(null)
  const [discountId, setDiscountId] = useState<PrescriptionFileType[]>([])

  useEffect(() => {
    onFileSelect(discountId)
  }, [discountId])

  const onUploadPhoto = () => {
    setIsUploadModalOpen(false)
    fileInputRef?.current?.click()
  }
  const onTakePhoto = () => {
    setIsUploadModalOpen(false)
    setIsCameraModalOpen(true)
  }

  const handleOnCameraSave = (image: string) => {
    const file = base64toFile(image)

    if (fileRetryIndex !== null) {
      const updatedDiscountId = [...discountId]
      updatedDiscountId[fileRetryIndex] = {
        blob: URL.createObjectURL(file),
        file,
        hasSizeError: false,
        hasTypeError: false,
      }
      setDiscountId(updatedDiscountId)
      setFileRetryIndex(null)
    } else {
      setDiscountId(prevState => [
        ...prevState,
        {
          blob: URL.createObjectURL(file),
          file,
          hasSizeError: false,
          hasTypeError: false,
        },
      ])
    }
  }

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event?.target?.files

    if ((selectedFiles?.length || 0) + discountId.length > 5) {
      return
    }

    if (selectedFiles) {
      const newDiscountId = Array.from(selectedFiles).map(file => {
        const hasSizeError = file.size > 5 * 1024 * 1024
        const hasTypeError =
          !IMAGE_MIME_TYPES.includes(file.type as FileUploadMediaMimeType) &&
          !FILE_MIME_TYPES.includes(file.type as FileUploadFileMimeType)

        return {
          blob: URL.createObjectURL(file),
          file,
          hasTypeError,
          hasSizeError,
        }
      })

      if (fileRetryIndex !== null) {
        const updatedDiscountId = [...discountId]
        updatedDiscountId[fileRetryIndex] = newDiscountId[0]
        setDiscountId(updatedDiscountId)
        setFileRetryIndex(null)
      } else {
        setDiscountId(prevState => [...prevState, ...newDiscountId])
      }
    }
  }

  const handleRemoveFile = (fileIndex: number) => {
    setDiscountId(prevState =>
      prevState.filter((_, index) => index !== fileIndex),
    )
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRetryFile = (fileIndex: number) => {
    setFileRetryIndex(fileIndex)
    setIsUploadModalOpen(true)
  }

  return (
    <>
      <ContentContainer
        title=""
        className="max-w-[560px]"
        hasTitleButton={false}
        hasSubtitle={false}
        isBackHidden={true}
        contentClassName="px-6 pt-4 pb-9 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="h6-bold">Attach Senior Citizen or PWD ID</p>
          {discountId.some(item => item.hasTypeError) && (
            <PrescriptionErrorMessage>
              {INVALID_FILE_FORMAT_ERROR_MESSAGE}
            </PrescriptionErrorMessage>
          )}
          {discountId.some(item => item.hasSizeError) && (
            <PrescriptionErrorMessage>
              Maximum of 5mb file size allowed
            </PrescriptionErrorMessage>
          )}
          <div>
            {discountId?.map((id, index) => {
              return (
                <div
                  key={`selected-file-${index}`}
                  className="flex flex-row items-center justify-between mb-2">
                  <div className="flex flex-row items-center gap-1">
                    <Image
                      src={
                        id?.file?.type?.includes('pdf')
                          ? OnErrorPlaceholder
                          : id.blob
                      }
                      alt={`thumbnail-preview-${index}`}
                      width={40}
                      height={40}
                      className="h-[40px] w-[38px] object-cover object-center rounded-[4.8px]"
                    />
                    <p className="body-bold text-textPrimary text-green">
                      {id.file.name}
                    </p>
                    {id.hasSizeError || id.hasTypeError ? (
                      <CircleAlert
                        size={13}
                        fill={COLOR_CODE.ERROR_500}
                        stroke="white"
                      />
                    ) : (
                      <CircleCheck size={13} stroke={COLOR_CODE.SUCCESS_200} />
                    )}
                  </div>

                  {id.hasSizeError || id.hasTypeError ? (
                    <Button
                      variant="plain"
                      size="sm"
                      onClick={() => handleRetryFile(index)}>
                      <Image src={RetryIcon} alt="retry-icon" width={16} />
                    </Button>
                  ) : (
                    <Button
                      variant="plain"
                      size="sm"
                      onClick={() => handleRemoveFile(index)}>
                      <Image src={DeleteIcon} alt="delete-icon" width={12} />
                    </Button>
                  )}
                </div>
              )
            })}
          </div>

          <Button
            variant="default"
            size="full"
            className="body-bold bg-gray-50 text-textPrimary normal-case rounded-full hover:bg-gray-100"
            disabled={discountId.length == 1}
            onClick={() => setIsUploadModalOpen(true)}>
            <Image src={PaperClipIcon} alt="paper-clip-icon" />
            Upload ID
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          <p className="h6-bold">Order summary</p>
          <OrderSummary
            total={orderSummary.totalOrder}
            cashDiscount={orderSummary.cashDiscount}
            seniorPwdDiscount={0}
            amountDue={orderSummary.amountDue}
            vat={orderSummary.vat}
            totalAmount={orderSummary.totalAmountDue}
          />
        </div>

        <Button
          size="full"
          className="confirm-button"
          disabled={
            disableCheckout ||
            discountId.some(item => item.hasTypeError) ||
            discountId.some(item => item.hasSizeError)
          }
          onClick={onCheckout}>
          Submit Order
        </Button>
      </ContentContainer>

      <input
        type="file"
        accept={ALLOWED_FILE_FORMAT}
        multiple
        ref={fileInputRef}
        onChange={onFileChange}
        className="hidden"
      />
      <WebCamModal
        isWebCameraOpen={isCameraModalOpen}
        onSave={handleOnCameraSave}
        onSetLoadingDone={() => setIsCameraModalOpen(false)}
      />
      <UploadImageModal
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onTakePhoto={onTakePhoto}
        onUploadPhoto={onUploadPhoto}
        allowedFormats={ALLOWED_FILE_FORMAT}
      />
    </>
  )
}

export default CheckoutSummary
