/*
 * Created Date: February 4th 2025, 12:00:36 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useState } from 'react'
import { LOCATION_OPTIONS } from '@/utils/fixtures'

import { Button } from '../ui/button'
import PickupLocationToggleGroupSingle from '../ui/input/PickupLocationToggleGroupSingle'

const PickUpLocationForm: FC<IPickupLocationFormProps> = ({
  site,
  setSite,
  closeModal,
}) => {
  const [selectedSite, setSelectedSite] = useState<string>(site.value)

  const handleSelectLocation = () => {
    setSite({
      name:
        LOCATION_OPTIONS.find(option => option.value === selectedSite)?.name ||
        '',
      value: selectedSite,
    })
    closeModal?.()
  }

  return (
    <div className="flex flex-col gap-4">
      <PickupLocationToggleGroupSingle
        options={LOCATION_OPTIONS}
        value={selectedSite}
        onChange={setSelectedSite}
      />
      <Button
        variant="default"
        size="lg"
        className="w-full"
        onClick={handleSelectLocation}
        disabled={selectedSite === '' || selectedSite === '-' ? true : false}>
        Continue
      </Button>
    </div>
  )
}

export default PickUpLocationForm
