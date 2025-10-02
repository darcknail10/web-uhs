/*
 * Created Date: July 16th 2025, 2:14:26 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 18th 2025, 9:59:26 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog'
import ConsentFormToggle from '../toggle/ConsentFormToggle'

import DoctorSignatureModal from './DoctorSignatureModal'

interface IMedicalCertificateConsentModal {
  open: boolean
  onOpenChange: () => void
  onSuccess: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  admission_no: string
  discharge_no: string
}

const MedicalCertificateConsentModal: FC<IMedicalCertificateConsentModal> = ({
  open,
  onOpenChange,
  onSuccess,
  defaultOpen,
  modal,
  title,
  admission_no,
  discharge_no,
}) => {
  const [isConsentAccepted, setIsConsentAccepted] = useState<boolean>(false)
  const [isDoctorSignatureModalOpen, setIsDoctorSignatureModalOpen] =
    useState<boolean>(false)
  const onToggle = (value: boolean) => {
    setIsConsentAccepted(value)
  }

  useEffect(() => {
    if (open) {
      setIsConsentAccepted(false)
    }
  }, [open])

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
          <h5>ELECTRONIC SIGNATURE ACKNOWLEDGEMENT AND CONSENT FORM</h5>
          <p>
            I agree and understand that by signing the Electronic Signature
            Acknowledgment and Consent Form, that my electronic signature is the
            legal equivalent of my manual/handwritten signature and I consent to
            be legally bound to this Medical Certificate.
          </p>
          <p>
            Under penalty of perjury, I herewith affirm that my electronic
            signature is signed by myself with full knowledge and consent and am
            legally bound to the terms and conditions stated herein
          </p>
          <ConsentFormToggle
            label="Accept"
            value={isConsentAccepted}
            onToggle={value => onToggle(value)}
          />
          <DialogFooter>
            <div className="flex flex-col items-center space-y-4 w-full">
              <Button
                className="w-full h7 rounded-full normal-case font-extrabold"
                disabled={!isConsentAccepted}
                onClick={() => {
                  onOpenChange()
                  setIsDoctorSignatureModalOpen(true)
                }}>
                Save
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <DoctorSignatureModal
        onOpenChange={() => {
          setIsDoctorSignatureModalOpen(false)
        }}
        onSuccess={() => {
          setIsDoctorSignatureModalOpen(false)
          onSuccess()
        }}
        admission_no={admission_no}
        discharge_no={discharge_no}
        open={isDoctorSignatureModalOpen}
      />
    </>
  )
}

export default MedicalCertificateConsentModal
