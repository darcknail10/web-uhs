/*
 * Created Date: January 10th 2025, 3:11:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 11th 2025, 5:49:46 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ModalLayout from '@/components/layouts/ModalLayout'
import XButton from '@/components/ui/button/XButton'
import ItHelpDeskContact from '@/components/ui/custom/ITHelpDeskContact'

const NoHisRecordModal: React.FC<IModalProps> = ({
  isOpen,
  onClose,
}: IModalProps): ReactNode | null => {
  if (!isOpen) {
    return null
  }

  return (
    <ModalLayout>
      <div className="flex flex-col w-full">
        <div className="flex flex-row justify-between items-center w-full py-[13px]">
          <h4 className="h4-bold">User does not have an HIS account.</h4>
          <div>
            <XButton onClose={onClose} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="bodysub-regular">
            You may IT HelpDesk for further assistance.
          </p>

          <ItHelpDeskContact />
        </div>
      </div>
    </ModalLayout>
  )
}

export default NoHisRecordModal
