/*
 * Created Date: January 26th 2025, 1:45:01 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: August 27th 2025, 10:40:58 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, ReactNode, useState } from 'react'
import Image from 'next/image'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import PDFViewer from '@/components/ui/pdf-viewer'
import {
  DISCHARGE_INSTRUCTION_MESSAGES,
  DISCHARGE_STATUS,
  TRANSACTION_TYPE,
} from '@/fixtures/doki'
import { DOCTOR_SIDEBAR_OPTION } from '@/fixtures/doki'
import {
  approveRevokeDischargeInstruction,
  fetchRevisionNotesHistory,
} from '@/services/inpatientService'
import useAuthStore from '@/state/useAuthStore'
import { convertHeicToJpeg, isHeicImage } from '@/utils/convertHeicToJpeg'
import { formatDateTime } from '@/utils/datetimeHelper'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'
import { DATETIME_FORMAT } from '@/utils/fixtures'
import { parseAndFormatFullName, toTitleCase } from '@/utils/stringHelper'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import ImageViewer from '../image-viewer'

import ReturnRevisionModal from './ReturnRevisionModal'
import RevisionNoteHistoryModal from './RevisionNoteHistoryModal'

interface IDischargeInstructionDownloadModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  patientDetails?: InPatientDetailsType
  accountNo?: string
  status?: string
  imagePreview?: string | Blob | null
  imageWidth?: number
  imageHeight?: number
  onClickDownload?: () => void
  forApproval?: boolean
  resiCode?: string
  onApproveOrRevoke?: () => void
  forDIApproval?: boolean
}

const generateImagePreview = (
  imagePreview: string | Blob | null | undefined,
  imageWidth?: number,
  imageHeight?: number,
): ReactNode => {
  if (!imagePreview) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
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
const DischargeInstructionDownloadModal: FC<
  IDischargeInstructionDownloadModal
> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  patientDetails,
  accountNo,
  status,
  imagePreview,
  onClickDownload,
  imageWidth,
  imageHeight,
  forApproval,
  resiCode,
  onApproveOrRevoke,
  forDIApproval,
}) => {
  const currentUser = useAuthStore(state => state.user)
  const [isRevisionHistoryModal, setIsRevisionHistoryModal] =
    useState<boolean>(false)
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false)
  const [isReturnRevisionModalOpen, setIsReturnRevisionModalOpen] =
    useState<boolean>(false)
  const [dischargeInstructionStatus, setDischargeInstructionStatus] = useState<
    (typeof DISCHARGE_STATUS)[keyof typeof DISCHARGE_STATUS]
  >(status as (typeof DISCHARGE_STATUS)[keyof typeof DISCHARGE_STATUS])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [revisionHistory, setRevisionHistory] = useState<
    RevisionNoteHistoryType[]
  >([])

  const handleOnClickDownload = () => {
    if (onClickDownload) {
      onClickDownload()
    } else {
      if (!imagePreview || typeof imagePreview === 'string') return

      const fileName = `Discharge Ins - ${patientDetails?.last_name.toUpperCase()}, ${toTitleCase(patientDetails?.first_name ?? '')} ${toTitleCase(patientDetails?.middle_name ?? '')}_${formatDateTime(new Date(patientDetails?.discharged_date ?? ''), DATETIME_FORMAT.MONTHDAYYEAR)}`

      const url = URL.createObjectURL(imagePreview)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)

      link.click()

      URL.revokeObjectURL(url)
      document.body.removeChild(link)
    }
  }

  const handleOnConfirmApproveRevoke = async () => {
    setIsLoading(true)
    setIsConfirmModalOpen(false)

    try {
      const is_being_revoked: boolean = !(
        dischargeInstructionStatus === DISCHARGE_STATUS.APPROVED
      )

      const response: DischargeInstructionApprovedRevokedResponseType =
        await approveRevokeDischargeInstruction(
          accountNo ?? '',
          currentUser?.doctorCode ?? '',
          parseAndFormatFullName(currentUser?.patientName ?? '').formatted,
          is_being_revoked,
        )

      if (response?.is_ok) {
        setDischargeInstructionStatus(response.data.ds_status)
        toast.dismiss()
        toast.success(
          `Discharge Instruction ${is_being_revoked ? 'approved' : 'revoked'} `,
          {
            duration: 1500,
            position: 'bottom-left',
          },
        )
      } else {
        toast.dismiss()
        toast.error(`${GENERIC_ERROR_MESSAGE} while fetching file`, {
          duration: 1500,
          position: 'bottom-left',
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Error confirming approval: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
      onApproveOrRevoke?.()
    }
  }

  const handleViewRevisionNotHistory = async () => {
    if (!accountNo) return

    setIsLoading(true)
    try {
      const response: DischargeInstructionRevisionHistoryResponseType =
        await fetchRevisionNotesHistory(
          TRANSACTION_TYPE.DISCHARGE_INSTRUCTION,
          accountNo,
        )

      if (response.is_ok) {
        setRevisionHistory(response.data)
        setIsRevisionHistoryModal(true)
      } else {
        toast.dismiss()
        toast.error(
          `${GENERIC_ERROR_MESSAGE} while fetching revision history`,
          {
            duration: 1500,
            position: 'bottom-left',
          },
        )
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Error fetching revision note history',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
    }
  }

  const isPreviewLoading = !imagePreview

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={onOpenChange}
        defaultOpen={defaultOpen}
        modal={modal}>
        <DialogContent
          aria-describedby={undefined}
          showCloseButton
          onInteractOutside={e => e.preventDefault()}
          onEscapeKeyDown={e => e.preventDefault()}
          className="flex flex-col max-w-[700px] gap-4 bg-white">
          <DialogHeader>
            <DialogTitle className="pb-2">{title || ''}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-10">
            {generateImagePreview(imagePreview, imageWidth, imageHeight)}
          </div>
          {forApproval ? (
            <DialogFooter>
              <div className="flex flex-col items-center space-y-4 w-full">
                {![
                  DISCHARGE_STATUS.FOR_APPROVAL,
                  DISCHARGE_STATUS.APPROVED,
                ].includes(dischargeInstructionStatus) && (
                  <Button
                    className="w-full h-7 rounded-full normal-case font-extrabold"
                    onClick={handleOnClickDownload}
                    disabled={isLoading || isPreviewLoading}>
                    Download File
                  </Button>
                )}
                <p className="self-start text-left text-sm text-textSecondary">
                  {DISCHARGE_INSTRUCTION_MESSAGES.DISCHARGE_DATE_DISCLAIMER}
                </p>
                {dischargeInstructionStatus === DISCHARGE_STATUS.APPROVED ? (
                  <div className="flex flex-row w-full">
                    <Button
                      className="w-full rounded-xl bg-yellow-400 hover:bg-yellow-400 normal-case text-textSecondary font-extrabold"
                      disabled={isLoading || isPreviewLoading}
                      onClick={() => setIsConfirmModalOpen(true)}>
                      Revoke Discharge Instruction
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-row space-x-2 w-full">
                    <Button
                      className="w-full rounded-xl normal-case font-extrabold"
                      disabled={isLoading || isPreviewLoading}
                      onClick={() => setIsConfirmModalOpen(true)}>
                      Approve Discharge Instruction
                    </Button>
                    <Button
                      className="w-full rounded-xl bg-yellow-400 hover:bg-yellow-400 text-textSecondary normal-case font-extrabold"
                      disabled={isLoading || isPreviewLoading}
                      onClick={() => setIsReturnRevisionModalOpen(true)}>
                      Return for Revision
                    </Button>
                  </div>
                )}
                <Button
                  type="button"
                  variant="link"
                  className="items-center text-primary cursor-pointer hover:no-underline font-bold text-sm normal-case w-fit"
                  disabled={isLoading || isPreviewLoading}
                  onClick={handleViewRevisionNotHistory}>
                  View Revision Note History
                </Button>
              </div>
            </DialogFooter>
          ) : (
            <div className="flex flex-col items-center space-y-4 w-full">
              <p className="self-start text-left text-sm text-textSecondary">
                {DISCHARGE_INSTRUCTION_MESSAGES.DISCHARGE_DATE_DISCLAIMER}
              </p>
              {!forDIApproval && (
                <Button
                  className="w-full h-7 rounded-full normal-case font-extrabold"
                  onClick={handleOnClickDownload}
                  disabled={isLoading || isPreviewLoading}>
                  Download File
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
      <ConfirmationModal
        confirmMessage={`${dischargeInstructionStatus === DISCHARGE_STATUS.APPROVED ? 'Revoke' : 'Approve'} Discharge Instruction?`}
        open={isConfirmModalOpen}
        onOpenChange={setIsConfirmModalOpen}
        onYesMessage={
          dischargeInstructionStatus === DISCHARGE_STATUS.APPROVED
            ? 'Confirm'
            : 'Yes, Approve'
        }
        onYes={() => {
          handleOnConfirmApproveRevoke()
        }}
        onNoMessage="Cancel"
        onNo={() => setIsConfirmModalOpen(false)}
      />
      <ReturnRevisionModal
        onOpenChange={() => {
          setIsReturnRevisionModalOpen(false)
        }}
        title="Return for Revision"
        module={DOCTOR_SIDEBAR_OPTION.IN_PATIENTS}
        accountNo={accountNo ?? ''}
        resiCode={resiCode ?? ''}
        open={isReturnRevisionModalOpen}
      />
      <RevisionNoteHistoryModal
        onOpenChange={() => {
          setIsRevisionHistoryModal(false)
        }}
        title="Revision Note History"
        data={revisionHistory}
        open={isRevisionHistoryModal}
      />
    </>
  )
}

export default DischargeInstructionDownloadModal
