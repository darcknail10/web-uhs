/*
 * Created Date: June 30th 2025, 1:55:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 30th 2025, 2:34:00 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import DoctorPrivacyNotice from '@/components/ui/custom/DoctorPrivacyNotice'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'
import { PAGE_HEADER } from '@/utils/fixtures'
import { DialogProps } from '@radix-ui/react-dialog'

const DoctorPrivacyNoticeModal: React.FC<DialogProps> = ({
  open,
  onOpenChange,
  modal,
}): ReactNode => (
  <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
    <DialogContent className="h-[644px] overflow-auto" showCloseButton>
      <DialogHeader className="font-extrabold uppercase">
        {PAGE_HEADER.TERMS_AND_CONDITIONS}
      </DialogHeader>
      <DoctorPrivacyNotice isLogoCenter={true} />
    </DialogContent>
  </Dialog>
)

export default DoctorPrivacyNoticeModal
