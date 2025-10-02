/*
 * Created Date: July 17th 2025, 10:36:11 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 18th 2025, 12:34:08 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { getDoctorSavedSignature } from '@/services/finalDxMedCertService'
import { updateDoctorSignature } from '@/services/finalDxMedCertService'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import SignaturePad from '../input/DoctorSignaturePad'

interface IDoctorSignatureModalProps {
  open: boolean
  onOpenChange: () => void
  onSuccess?: () => void
  defaultOpen?: boolean
  modal?: boolean
  admission_no: string
  discharge_no: string
}

const DoctorSignatureModal: FC<IDoctorSignatureModalProps> = ({
  open,
  onOpenChange,
  onSuccess,
  defaultOpen,
  modal,
  admission_no,
  discharge_no,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [savedDoctorSignature, setSavedDoctorSignature] = useState<string>('')
  const [clearDoctorSignature, setClearDoctorSignature] =
    useState<boolean>(false)
  const [newDoctorSignature, setNewDoctorSignature] = useState<string>('')

  useEffect(() => {
    if (!open) return

    const fetchDoctorSavedSignature = async () => {
      setIsLoading(true)

      try {
        const response: GetDoctorSavedSignatureResponseType =
          await getDoctorSavedSignature()

        if (response.is_ok && response.signature) {
          const formattedSignature: string = `data:image/png;base64,${response.signature}`
          setSavedDoctorSignature(formattedSignature)
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        console.error(
          'Get Doctor Saved Signature error: ',
          error?.message ?? GENERIC_ERROR_MESSAGE,
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchDoctorSavedSignature()
  }, [open])

  const handleSaveSignature = async () => {
    try {
      const response: UpdateDoctorSignatureResponseType =
        await updateDoctorSignature(
          admission_no,
          discharge_no,
          newDoctorSignature,
        )
      if (response.is_ok && response) {
        toast.dismiss()
        toast.success('Update Doctor Signature successful!', {
          duration: 1500,
          position: 'bottom-left',
        })

        onOpenChange()
        onSuccess?.()
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Update Doctor Signature error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  const handleSignatureReformat = (newUrl: string) => {
    const rawBase64: string = newUrl.replace(/^data:image\/png;base64,/, '')
    setNewDoctorSignature(rawBase64)
  }

  const modalText = () => {
    if (!savedDoctorSignature) {
      return 'Draw e-Signature'
    }

    return 'Would you like to reuse your saved signature?'
  }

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
            <DialogTitle className="pb-2">{modalText()}</DialogTitle>
          </DialogHeader>
          {isLoading ? (
            <Loader2 className="animate-spin w-full" />
          ) : (
            <SignaturePad
              currentSignature={savedDoctorSignature}
              onSaveSignature={newUrl => handleSignatureReformat(newUrl)}
              resetSignature={clearDoctorSignature}
              onResetComplete={() => setClearDoctorSignature(false)}
            />
          )}
          <DialogFooter>
            {savedDoctorSignature ? (
              <div className="flex flex-row space-x-2 w-full">
                <Button
                  variant="outline"
                  className="w-full rounded-xl normal-case text-textPrimary font-extrabold"
                  onClick={() => setSavedDoctorSignature('')}>
                  Sign Again
                </Button>
                <Button
                  className="w-full rounded-xl normal-case font-extrabold"
                  onClick={handleSaveSignature}>
                  Yes
                </Button>
              </div>
            ) : (
              <div className="flex flex-row space-x-2 w-full">
                <Button
                  variant="outline"
                  className="w-full rounded-xl normal-case text-textPrimary font-extrabold"
                  onClick={() => setClearDoctorSignature(true)}>
                  Clear and draw again
                </Button>
                <Button
                  className="w-full normal-case rounded-xl"
                  onClick={handleSaveSignature}>
                  Save
                </Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default DoctorSignatureModal
