/*
 * Created Date: February 4th 2025, 12:28:22 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 30th 2025, 10:47:59 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import React, { FC } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

const ChangeLocationConfirmationModal: FC<
  ChangeLocationConfirmationModalProps
> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  onYes,
  onNo,
  mode,
  listMode,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogTitle className="hidden">Change Location</DialogTitle>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[390px] gap-5">
        <p className="pt-8 text-left h6-regular text-textPrimary">
          {`You have an added ${mode}/s from different site. If you wish to
          continue, the added ${mode}/s will be cleared from your ${listMode}.`}
        </p>
        <p className="text-left h6-regular text-textPrimary">
          Do you wish to continue?
        </p>
        <div className="flex flex-row gap-2">
          <Button className="dialog-btn bg-primaryIcon" onClick={onYes}>
            Yes
          </Button>
          <Button variant="outline" className="dialog-btn" onClick={onNo}>
            No
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ChangeLocationConfirmationModal
