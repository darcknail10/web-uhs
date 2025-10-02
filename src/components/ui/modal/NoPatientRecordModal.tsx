/*
 * Created Date: January 10th 2025, 3:11:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 3rd 2025, 6:49:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ModalLayout from '@/components/layouts/ModalLayout'
import XButton from '@/components/ui/button/XButton'
import CHHContact from '@/components/ui/custom/CHHContact'

const NoPatientRecordModal: React.FC<IModalProps> = ({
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
          <h4 className="h4-bold">Patient does not have Hospital record.</h4>
          <div>
            <XButton onClose={onClose} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="bodysub-regular">
            You may call us for further assistance.
          </p>

          <CHHContact isTwoColumns={true} />
        </div>
      </div>
    </ModalLayout>
  )
}

export default NoPatientRecordModal
