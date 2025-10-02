/*
 * Created Date: February 3rd 2025, 6:49:04 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 3rd 2025, 7:01:03 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ModalLayout from '@/components/layouts/ModalLayout'
import { Button } from '@/components/ui/button'
import XButton from '@/components/ui/button/XButton'
import CHHContact from '@/components/ui/custom/CHHContact'

const RequestProcessingModal: React.FC<IModalProps> = ({
  isOpen,
  onClose,
}: IModalProps): ReactNode | null => {
  if (!isOpen) {
    return null
  }

  return (
    <ModalLayout>
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-row justify-between items-start w-full bodysub-regular py-[13px]">
          <p>
            Your request is currently being processed and you will receive a
            confirmation within 24 hours. For any inquiries. you may call us for
            further assistance.
          </p>
          <div>
            <XButton onClose={onClose} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <CHHContact isTwoColumns={true} />
        </div>

        <Button
          className="font-poppins-bold normal-case text-center w-full"
          onClick={onClose as VoidFunctionType}>
          Okay
        </Button>
      </div>
    </ModalLayout>
  )
}

export default RequestProcessingModal
