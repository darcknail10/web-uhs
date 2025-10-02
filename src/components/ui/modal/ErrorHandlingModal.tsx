/*
 * Created Date: July 22nd 2025, 1:36:21 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 18th 2025, 10:54:33 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { DialogProps } from '@radix-ui/react-dialog'

type ErrorHandlingModalPropsType = DialogProps & {
  header: string
  text: string
  confirmLabel?: string
  onConfirmClick: () => void
}

const ErrorHandlingModal: React.FC<ErrorHandlingModalPropsType> = ({
  open,
  onOpenChange,
  modal,
  header,
  text,
  confirmLabel = 'Okay',
  onConfirmClick,
}): ReactNode => (
  <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
    <DialogContent className="h6-bold p-4">
      <div className="flex flex-col gap-6">
        <h6>{header}</h6>
        <h6>{text}</h6>
      </div>
      <Button
        variant="default"
        className="capitalize w-full"
        onClick={onConfirmClick}>
        {confirmLabel}
      </Button>
    </DialogContent>
  </Dialog>
)

export default ErrorHandlingModal
