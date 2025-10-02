/*
 * Created Date: January 16th 2025, 3:53:18 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 24th 2025, 10:40:48 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC } from 'react'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const ConfirmationModal: FC<ConfirmationModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  onYes,
  onNo,
  title,
  confirmMessage,
  confirmMessageSubText,
  classNameConfirmText,
  classNameSubText,
  className,
  width = 390,
  showCloseButton,
  onYesMessage = 'Yes',
  onNoMessage = 'No',
  buttonsClassName,
  colorConfirmBtn,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogTitle className="hidden">{title}</DialogTitle>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={showCloseButton}
        className={cn('flex flex-col gap-10', className, `max-w-[${width}px]`)}>
        <h4
          className={cn(
            showCloseButton && 'pt-10',
            'h4-bold text-textPrimary',
            classNameConfirmText,
          )}>
          {confirmMessage}
        </h4>
        {Boolean(confirmMessageSubText) ? (
          <p
            className={cn(
              { 'h5-bold text-textPrimary': !classNameSubText },
              classNameConfirmText,
              classNameSubText,
            )}>
            {confirmMessageSubText}
          </p>
        ) : null}
        <div
          className={clsx('flex', buttonsClassName, {
            'gap-2': !buttonsClassName,
          })}>
          <Button
            className={clsx(
              'dialog-btn bg-primaryIcon w-full',
              colorConfirmBtn,
            )}
            onClick={onYes}>
            {onYesMessage}
          </Button>
          <Button
            variant="outline"
            className="dialog-btn w-full"
            onClick={onNo}>
            {onNoMessage}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ConfirmationModal
