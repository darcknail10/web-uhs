/*
 * Created Date: March 11th 2025, 5:48:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 3rd 2025, 6:59:41 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ModalLayout from '@/components/layouts/ModalLayout'
import { Button } from '@/components/ui/button'
import XButton from '@/components/ui/button/XButton'

interface IPreProcedureModalProps extends IModalProps {
  preparationList: PreparationListItemType[]
}

const PreProcedureModal: React.FC<IPreProcedureModalProps> = ({
  preparationList,
  isOpen,
  onClose,
}: IPreProcedureModalProps): ReactNode | null => {
  if (!isOpen) {
    return null
  }

  return (
    <ModalLayout>
      <div className="flex flex-col justify-between gap-4 w-full">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row justify-between items-center pb-4 w-full">
            <h6 className="h6-bold">Pre-Procedure Instructions</h6>
            <div>
              <XButton onClose={onClose} />
            </div>
          </div>
          <div className="flex flex-col gap-4 overflow-auto h-[313px]">
            {preparationList.map((item: PreparationListItemType) => (
              <div key={`${item.typeOfService}-${item.preparation}`}>
                <p className="body-bold">{item.typeOfService}</p>
                <ul className="list-disc list-inside bodysub-regular">
                  <li>{item.preparation}</li>
                </ul>
              </div>
            ))}
          </div>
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

export default PreProcedureModal
