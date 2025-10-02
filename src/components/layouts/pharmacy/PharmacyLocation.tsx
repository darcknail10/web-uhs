/*
 * Created Date: February 6th 2025, 1:16:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 18th 2025, 11:05:56 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { Map } from 'lucide-react'
import { Button } from '@/components/ui/button'
import DirectionsModal from '@/components/ui/modal/DirectionsModal'
import MapPinIcon from '@/public/icons/map-pin.svg'
import { LOCATION_OPTIONS } from '@/utils/fixtures'
import { mergeClassNames } from '@/utils/twHelper'

interface IPharmacyLocationProps {
  className?: string
  site?: string
}

type CheckoutLocationType =
  | {
      name: string
      value: string
      fullAddress: string
      operatingHours: string
      contactNumber: string
    }
  | undefined

const PharmacyLocation: React.FC<IPharmacyLocationProps> = ({
  className,
  site = 'default',
}: IPharmacyLocationProps): ReactNode => {
  const [isMapModalOpen, setIsMapModalOpen] = useState<boolean>(false)
  const [locationDetails, setLocationDetails] =
    useState<CheckoutLocationType>(undefined)

  useEffect(() => {
    if (site !== 'default') {
      const location = LOCATION_OPTIONS.find(option => option.value === site)
      setLocationDetails(location)
    }
  }, [site])

  return (
    <>
      <div
        className={mergeClassNames(
          'flex flex-row items-start gap-4 px-6 py-4',
          className,
        )}>
        <Image src={MapPinIcon} alt="map-pin-icon" width={20} height={20} />
        <div>
          <p className="body-bold">{locationDetails?.name}</p>
          <p className="body-regular">{locationDetails?.fullAddress}</p>
          <p className="body-regular">{locationDetails?.contactNumber}</p>
          <p className="body-regular">
            Store Hours: {locationDetails?.operatingHours}
          </p>
          <Button
            variant="plain"
            size="sm"
            className="body-bold px-0"
            onClick={() => setIsMapModalOpen(true)}>
            <Map size={12} strokeWidth={2.8} />
            <p>View Map</p>
          </Button>
        </div>
      </div>

      <DirectionsModal
        open={isMapModalOpen}
        onOpenChange={setIsMapModalOpen}
        site={site as PharmacySiteType}
      />
    </>
  )
}

export default PharmacyLocation
