import { FC, ReactNode } from 'react'
import CaseRatesForm from '@/components/forms/CaseRatesForm'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { DialogProps } from '@radix-ui/react-dialog'

type CaseRatesModalProps = DialogProps &
  DialogContentAddtlProps & {
    open: boolean
    className: string
  }

const CaseRatesModal: FC<CaseRatesModalProps> = ({
  open,
  modal,
  onOpenChange,
  className,
}: CaseRatesModalProps): ReactNode => (
  <Dialog open={open} modal={modal} onOpenChange={onOpenChange}>
    <DialogContent
      showCloseButton={true}
      className={cn('flex flex-col gap-5 max-h-5/6', className)}>
      <DialogHeader>
        <DialogTitle className="font-medium">Case Rates</DialogTitle>
      </DialogHeader>
      <CaseRatesForm />
    </DialogContent>
  </Dialog>
)

export default CaseRatesModal
