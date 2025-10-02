/*
 * Created Date: February 3rd 2025, 10:52:09 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import PickUpLocationForm from '@/components/forms/PickUpLocationForm'
import { DialogProps, DialogTitle } from '@radix-ui/react-dialog'

import { DialogContent, DialogHeader } from '../dialog'
import { Dialog } from '../dialog'

type ISelectLocationModalProps = DialogProps &
  DialogContentAddtlProps & {
    site: PickupLocationType
    setSite: (_site: PickupLocationType) => void
  }

const SelectLocationModal: FC<ISelectLocationModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  site,
  setSite,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[490px] gap-3">
        <DialogHeader>
          <DialogTitle className="h4-bold">Pick-Up Location</DialogTitle>
        </DialogHeader>

        <PickUpLocationForm
          site={site}
          setSite={setSite}
          closeModal={() => onOpenChange?.(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

export default SelectLocationModal
