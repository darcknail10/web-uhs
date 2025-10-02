/*
 * Created Date: July 1st 2025, 3:55:51 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 28th 2025, 6:44:11 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import UploadImageModal from '@/components/ui/modal/ImageUploadModal'
import WebCamModal from '@/components/ui/webCamera/WebCameraModal'
import DeleteIcon from '@/public/icons/close-red.svg'
import OnErrorPlaceholder from '@/public/icons/diagnostics/preparation.svg'
import PaperClipIcon from '@/public/icons/paper-clip.svg'
import RetryIcon from '@/public/icons/retry-icon.svg'
import { deleteMedicalRecordAttachment } from '@/services/recordsService'
import { convertHeicToJpeg } from '@/utils/convertHeicToJpeg'
import { COLOR_CODE, IMAGE_TYPES_TO_CONVERT } from '@/utils/fixtures'
import { getFileType, separateAllowedFormats } from '@/utils/imageHelper'
import { base64toFile } from '@/utils/stringHelper'

import PrescriptionErrorMessage from '../my-bag/PrescriptionErrorMessage'

interface FileUploadProps {
  header: string
  subHeader: string
  allowedFormat: string
  showRequiredComponents: boolean
  onFileSelect: (_files: FileUploadType[]) => void
  buttonText: string
  maxFileUpload: number
  disabled?: boolean
  showThumbPreview?: boolean
  filePreview?: FileUploadPreviewType[]
  readonly?: boolean
  isMedicalRecordUpload?: boolean
  onDeleteAttachment?: (onDelete: boolean) => void
  lazyUpload?: boolean
}

const FileUpload = ({
  header,
  subHeader,
  allowedFormat,
  showRequiredComponents,
  onFileSelect,
  buttonText,
  maxFileUpload,
  disabled = false,
  showThumbPreview = true,
  filePreview,
  readonly = false, // to allow management of filePreviews
  isMedicalRecordUpload = false,
  lazyUpload = true,
  onDeleteAttachment,
}: FileUploadProps) => {
  const [files, setFiles] = useState<FileUploadType[]>([])
  const [filePreviews] = useState<FileUploadPreviewType[]>([
    ...(filePreview || []),
  ])
  const [removedFilePreviews, setRemovedFilePreviews] = useState<
    FileUploadPreviewType[]
  >([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [fileRetryIndex, setfileRetryIndex] = useState<number | null>(null)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false)

  const [allowedExtensionTypes, setAllowedExtensionTypes] = useState<string[]>(
    [],
  )
  const [allowedMimeTypes, setAllowedMimeTypes] = useState<string[]>([])

  const activeFilePreviews = filePreviews.filter(
    name => !removedFilePreviews.includes(name),
  )
  const totalFileCount: number = files.length + activeFilePreviews.length

  useEffect(() => {
    if (files.length < 1 && !lazyUpload) return

    onFileSelect(files)
  }, [files])

  useEffect(() => {
    const { extensions, mimeTypes } = separateAllowedFormats(allowedFormat)
    setAllowedExtensionTypes(extensions)
    setAllowedMimeTypes(mimeTypes)
  }, [allowedFormat])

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
      const updatedPrescriptions = [...files]
      updatedPrescriptions[fileRetryIndex] = {
        blob: URL.createObjectURL(file),
        file,
        hasSizeError: false,
        hasTypeError: false,
      }
      setFiles(updatedPrescriptions)
      setfileRetryIndex(null)
    } else {
      setFiles(prevState => [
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

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event?.target?.files

    if ((selectedFiles?.length || 0) + files.length > maxFileUpload) {
      return
    }

    if (selectedFiles) {
      const newPrescriptions = await Promise.all(
        Array.from(selectedFiles).map(async file => {
          let processedFile = file
          let fileType = file.type

          const extension = file.name.split('.').pop()?.toLowerCase()

          const isJfif = extension === 'jfif'

          if (!processedFile.type) {
            fileType = getFileType(file.name)
          }

          if (IMAGE_TYPES_TO_CONVERT.includes(fileType)) {
            processedFile = await convertHeicToJpeg(file)
          }
          const hasSizeError: boolean = processedFile.size > 5 * 1024 * 1024
          const hasTypeError: boolean =
            ![...allowedMimeTypes, ...allowedExtensionTypes].includes(
              processedFile.type,
            ) || isJfif

          return {
            blob: URL.createObjectURL(processedFile),
            file: processedFile,
            hasSizeError,
            hasTypeError,
          }
        }),
      )

      if (fileRetryIndex !== null) {
        const updatedPrescriptions = [...files]
        updatedPrescriptions[fileRetryIndex] = newPrescriptions[0]
        setFiles(updatedPrescriptions)
        setfileRetryIndex(null)
      } else {
        setFiles(prevState => [...prevState, ...newPrescriptions])
      }
    }

    // Reset file input so the same file can be re-uploaded
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRemoveFile = (fileIndex: number) => {
    const newFiles = files.filter((_, i) => i !== fileIndex)
    setFiles(newFiles)
  }

  const handleRetryFile = (fileIndex: number) => {
    setfileRetryIndex(fileIndex)
    setIsUploadModalOpen(true)
  }

  const handleRemoveFilePreview = async (fileIndex: number, fileId: number) => {
    if (isMedicalRecordUpload) {
      await deleteMedicalRecordAttachment(fileId, 'medical-records')
      onDeleteAttachment?.(true)
    }

    const removed = filePreviews[fileIndex]
    setRemovedFilePreviews(prev => [...prev, removed])
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <div
            className={clsx('h6-bold', { required: showRequiredComponents })}>
            {header}
          </div>
          <div className="bodysub-regular text-grey-500 mt-1">{subHeader}</div>
        </div>
        {showRequiredComponents && (
          <div className="flex items-center gap-2 text-orange">
            <CircleAlert size={16} fill={COLOR_CODE.ORANGE} stroke="white" />
            <p className="body-regular !text-xs">
              You are required to upload a prescription
            </p>
          </div>
        )}
        {files.some(file => file.hasTypeError) && (
          <div className="flex items-center gap-2 text-red-500">
            <CircleAlert size={16} fill={COLOR_CODE.ERROR_500} stroke="white" />
            <p className="body-regular !text-xs">
              {`Only accepts ${allowedExtensionTypes.join(', ')}`}
            </p>
          </div>
        )}
        {files.some(file => file.hasSizeError) && (
          <PrescriptionErrorMessage>
            Maximum of 5mb file size allowed
          </PrescriptionErrorMessage>
        )}
        <div>
          {activeFilePreviews &&
            activeFilePreviews?.map((file, index) => (
              <div key={`preview-file-${index}`}>
                <div className="flex flex-row items-center gap-1">
                  <p className="truncate-text body-bold text-green text-textPrimary max-w-[300px]">
                    {file.fileNamePreview}
                  </p>
                  <Button
                    variant="plain"
                    size="sm"
                    disabled={readonly}
                    onClick={() =>
                      handleRemoveFilePreview(index, file.orderId)
                    }>
                    <Image
                      src={DeleteIcon}
                      alt="delete-icon"
                      width={12}
                      className="min-w-3 min-h-3"
                    />
                  </Button>
                </div>
              </div>
            ))}
        </div>

        <div>
          {files &&
            files?.map((file, index) => {
              return (
                <div
                  key={`selected-file-${index}`}
                  className="flex flex-row items-center justify-between mb-2">
                  <div className="flex flex-row items-center gap-1">
                    {showThumbPreview ?? (
                      <Image
                        src={
                          file?.file?.type?.includes('pdf')
                            ? OnErrorPlaceholder
                            : file.blob
                        }
                        alt={`thumbnail-preview-${index}`}
                        width={40}
                        height={40}
                        className="h-[40px] w-[38px] object-cover object-center rounded-[4.8px]"
                      />
                    )}

                    <p className="truncate-text body-bold text-green text-textPrimary max-w-[200px]">
                      {file.file.name}
                    </p>
                    {file.hasSizeError || file.hasTypeError ? (
                      <CircleAlert
                        size={13}
                        fill={COLOR_CODE.ERROR_500}
                        stroke="white"
                        className="min-w-[13px] min-h-[13px]"
                      />
                    ) : (
                      <CircleCheck
                        size={13}
                        stroke={COLOR_CODE.SUCCESS_200}
                        className="min-w-[13px] min-h-[13px]"
                      />
                    )}
                  </div>

                  {file.hasSizeError || file.hasTypeError ? (
                    <Button
                      variant="plain"
                      size="sm"
                      onClick={() => handleRetryFile(index)}>
                      <Image
                        src={RetryIcon}
                        alt="retry-icon"
                        width={16}
                        className="min-w-4 min-h-4"
                      />
                    </Button>
                  ) : (
                    <Button
                      variant="plain"
                      size="sm"
                      onClick={() => handleRemoveFile(index)}>
                      <Image
                        src={DeleteIcon}
                        alt="delete-icon"
                        width={12}
                        className="min-w-3 min-h-3"
                      />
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
          disabled={totalFileCount >= maxFileUpload || disabled}
          onClick={() => setIsUploadModalOpen(true)}>
          <Image src={PaperClipIcon} alt="paper-clip-icon" />
          {buttonText}
        </Button>
      </div>
      <input
        type="file"
        accept={[...allowedExtensionTypes, ...allowedMimeTypes].join(', ')}
        multiple
        ref={fileInputRef}
        onChange={onFileChange}
        className="hidden"
      />
      {
        <WebCamModal
          isWebCameraOpen={isCameraModalOpen}
          onSave={handleOnCameraSave}
          onSetLoadingDone={() => setIsCameraModalOpen(false)}
        />
      }
      <UploadImageModal
        title="Upload File"
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onTakePhoto={onTakePhoto}
        onUploadPhoto={onUploadPhoto}
        allowedFormats={allowedExtensionTypes.join(', ')}
      />
    </>
  )
}

export default FileUpload
