/*
 * Created Date: July 4th 2025, 9:04:50 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 6th 2025, 11:17:56 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, useState } from 'react'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import FormTextArea from '@/components/ui/input/FormTextArea'
import { TRANSACTION_TYPE } from '@/fixtures/doki'
import { DOCTOR_SIDEBAR_OPTION } from '@/fixtures/doki'
import { returnMedicalAbstractForRevision } from '@/services/dokiService'
import { returnMedicalCertificateForRevision } from '@/services/finalDxMedCertService'
import { returnDischargeInstructionForRevision } from '@/services/inpatientService'
import useAuthStore from '@/state/useAuthStore'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'

interface IReturnRevisionModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  module?: string
  accountNo?: string
  resiCode?: string | null
  discharge_no?: string
  drCode?: string
}

const ReturnRevisionModal: FC<IReturnRevisionModal> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  module,
  accountNo,
  resiCode,
  discharge_no,
  drCode,
}) => {
  const currentUser = useAuthStore(state => state.user)
  const [revisionNotesValue, setRevisionNotesValue] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleInputRevisionNotes = (value: string) => {
    setRevisionNotesValue(value)
  }

  const handleSaveReturnRevisionNotes = async () => {
    setIsLoading(true)

    try {
      const response: DischargeInstructionReturnRevisionResponseType =
        await returnDischargeInstructionForRevision(
          TRANSACTION_TYPE.DISCHARGE_INSTRUCTION,
          accountNo ?? '',
          revisionNotesValue,
          currentUser?.doctorCode ?? '',
          resiCode ?? '',
        )

      if (response.status === 200 || response.status === 201) {
        toast.dismiss()
        toast.success('Return Revision of Discharge Instruction successful', {
          duration: 1500,
          position: 'bottom-left',
        })
        onOpenChange()
      } else {
        toast.dismiss()
        toast.error('Return Revision of Discharge Instruction unsuccessful', {
          duration: 1500,
          position: 'bottom-left',
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Error saving revision notes: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
      setRevisionNotesValue('')
    }
  }

  const handleSaveMedicalCertificateForRevision = async () => {
    setIsLoading(true)

    try {
      const response: MedicalCertificateReturnRevisionResponseType =
        await returnMedicalCertificateForRevision(
          discharge_no ?? '',
          revisionNotesValue,
        )

      if (response.is_success) {
        toast.dismiss()
        toast.success('Return Revision of Discharge Instruction successful', {
          duration: 1500,
          position: 'bottom-left',
        })
        onOpenChange()
      } else {
        toast.dismiss()
        toast.error('Return Revision of Discharge Instruction unsuccessful', {
          duration: 1500,
          position: 'bottom-left',
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log(
        'Error saving revision notes: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
      setRevisionNotesValue('')
    }
  }

  const handleSaveReturnRevisionRemarks = async () => {
    setIsLoading(true)

    try {
      const response: MedicalAbstractReturnRevisionResponseType =
        await returnMedicalAbstractForRevision(
          0,
          'MA',
          accountNo ?? '',
          revisionNotesValue,
          drCode ?? '',
          null,
          null,
          resiCode ?? '',
        )

      if (response.is_success) {
        toast.dismiss()
        toast.success('Return Revision Remarks successful submitted', {
          duration: 1500,
          position: 'bottom-left',
        })
        onOpenChange()
      } else {
        toast.dismiss()
        toast.error('Return Revision Remarks unsuccessful', {
          duration: 1500,
          position: 'bottom-left',
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log(
        'Error saving revision notes: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
      setRevisionNotesValue('')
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
        onInteractOutside={e => e.preventDefault()}
        onEscapeKeyDown={e => e.preventDefault()}
        className="flex flex-col max-w-[700px] gap-4 bg-white">
        <DialogHeader>
          <DialogTitle className="pb-2">
            {title || 'Return for Revision'}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 w-full">
          <p className="self start text-left text-sm text-textSecondary font-extrabold">
            Enter your Revision Details
          </p>
          <FormTextArea
            placeholder="Type Here"
            value={revisionNotesValue}
            maxLength={250}
            onChange={handleInputRevisionNotes}
            showCounter
            isFloatingLabel={false}
          />
          <DialogFooter>
            <div className="flex flex-row space-x-2 w-full">
              <Button
                className="w-full h-7 rounded-xl"
                disabled={!revisionNotesValue || isLoading}
                onClick={
                  module === DOCTOR_SIDEBAR_OPTION.MEDICAL_ABSTRACT
                    ? handleSaveReturnRevisionRemarks
                    : module === DOCTOR_SIDEBAR_OPTION.IN_PATIENTS
                      ? handleSaveReturnRevisionNotes
                      : handleSaveMedicalCertificateForRevision
                }>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Confirm'}
              </Button>
              <Button
                variant="outline"
                className="w-full h-7 rounded-xl text-textPrimary font-extrabold"
                onClick={() => {
                  onOpenChange()
                  setRevisionNotesValue('')
                }}>
                Cancel
              </Button>
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ReturnRevisionModal
