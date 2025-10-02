/*
 * Created Date: January 17th 2025, 8:01:18 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 11th 2025, 11:28:11 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import Image, { StaticImageData } from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import DirectionCebuMap from '@/public/images/map-direction-cebu.svg'
import HospitalDirectionCebuMap from '@/public/images/map-direction-cebu-hospital.png'
import DirectionMandaueMap from '@/public/images/map-direction-mandaue.svg'
import HospitalDirectionMandaueMap from '@/public/images/map-direction-mandaue-hospital.png'
import DirectionMedMallMap from '@/public/images/map-direction-med-mall.svg'
import DirectionMap from '@/public/images/map-directions.png'
import { DialogProps } from '@radix-ui/react-dialog'

type DirectionsModalProps = DialogProps &
  DialogContentAddtlProps & {
    site?: PharmacySiteType | 'default'
    mode?: 'pharmacy' | 'hospital'
  }

const DirectionsModal: FC<DirectionsModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  site = 'default',
  mode = 'pharmacy',
}) => {
  const siteMapping: { [key: string]: StaticImageData } = {
    default: DirectionMap,
    cebu: DirectionCebuMap,
    mandaue: DirectionMandaueMap,
    medmall: DirectionMedMallMap,
  }
  const hospitalSiteMapping: { [key: string]: StaticImageData } = {
    cebu: HospitalDirectionCebuMap,
    mandaue: HospitalDirectionMandaueMap,
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[60%] max-h-[80%] gap-3 px-4 pt-6 pb-4">
        <DialogHeader>
          <DialogTitle className="text-xl font-poppins-bold">
            Direction
          </DialogTitle>
        </DialogHeader>
        <div className="relative overflow-hidden">
          <Image
            src={
              mode === 'hospital'
                ? hospitalSiteMapping[site]
                : siteMapping[site]
            }
            alt="Direction Map"
            priority
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default DirectionsModal
