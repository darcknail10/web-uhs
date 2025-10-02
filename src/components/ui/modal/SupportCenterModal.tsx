import { FC } from 'react'
import SupportContactDetails from '@/components/layouts/pharmacy/SupportContactDetails'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { PAGE_HEADER } from '@/utils/fixtures'

const SupportCenterModal: FC<SupportCenterModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogTitle className="hidden">
        {PAGE_HEADER.TERMS_AND_CONDITIONS}s
      </DialogTitle>
      <DialogContent aria-describedby={undefined} showCloseButton>
        <h4 className="text-textPrimary">Support Center</h4>
        <SupportContactDetails />
      </DialogContent>
    </Dialog>
  )
}

export default SupportCenterModal
