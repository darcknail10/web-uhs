/*
 * Created Date: January 13th 2025, 3:08:45 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 30th 2025, 2:14:55 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import TermsAndConditions from '@/components/ui/content/TermsAndConditions'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { PAGE_HEADER } from '@/utils/fixtures'
import { DialogTitle } from '@radix-ui/react-dialog'

const TermsAndConditionsModal: FC<TermsAndConditionsModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  showCloseButton,
  onAccept,
  onDecline,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogTitle className="hidden">
        {PAGE_HEADER.TERMS_AND_CONDITIONS}
      </DialogTitle>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={showCloseButton}
        className="fixed top-0 left-0 translate-x-0 translate-y-0 inset-0 w-screen h-screen max-w-full p-0 flex flex-col bg-background !rounded-none">
        <TermsAndConditions
          onBack={() => onOpenChange?.(false)}
          showButtons
          onAccept={onAccept}
          onDecline={onDecline}
        />
      </DialogContent>
    </Dialog>
  )
}

export default TermsAndConditionsModal
