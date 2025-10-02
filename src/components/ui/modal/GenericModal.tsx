/*
 * Created Date: February 4th 2025, 5:18:43 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import clsx from 'clsx'
import { DialogProps } from '@radix-ui/react-dialog'

import { Button } from '../button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'

type IGenericModalProps = DialogProps &
  DialogContentAddtlProps & {
    title?: string
    content?: string
    confirm: () => void
    confirmText?: string
  }

const GenericModal: FC<IGenericModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  content,
  confirm,
  confirmText = 'Confirm',
  showCloseButton = true,
  children,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={showCloseButton}
        className="flex flex-col max-w-[390px] max-h-[278px] gap-3">
        <DialogHeader>
          <DialogTitle className={clsx({ hidden: !title })}>
            {title}
          </DialogTitle>
        </DialogHeader>

        {children ? (
          children
        ) : (
          <div className="flex-1 mt-3">
            <p className="h4 font-bold text-textPrimary">{content}</p>
          </div>
        )}

        <Button
          variant="default"
          size="lg"
          className="w-full mt-3 capitalize font-bold"
          onClick={confirm}>
          {confirmText}
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default GenericModal
