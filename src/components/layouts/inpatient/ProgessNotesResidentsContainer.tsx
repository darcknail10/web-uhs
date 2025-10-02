/*
 * Created Date: July 3rd 2025, 6:14:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 27th 2025, 10:59:32 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import ProgressNotesResidentItem from '@/components/layouts/inpatient/ProgressNotesResidentItem'
import ShowMoreButton from '@/components/ui/button/ShowMoreButton'

interface IProgressNotesResidentsContainerProps {
  residents: ProgressNotesResidentItem[]
  onRedirect?: () => void
}

const ProgressNotesResidentsContainer: React.FC<
  IProgressNotesResidentsContainerProps
> = ({
  residents,
  onRedirect,
}: IProgressNotesResidentsContainerProps): ReactNode => {
  const isShowMoreButtonVisible: boolean = residents.length > 3
  const first3Residents: ProgressNotesResidentItem[] = [
    ...residents.slice(0, 3),
  ]

  const [isCollapsed, setIsCollapased] = useState<boolean>(false)
  const [displayResidents, setDisplayResidents] = useState<
    ProgressNotesResidentItem[]
  >([...first3Residents])

  useEffect(() => {
    if (isCollapsed) {
      setDisplayResidents([...residents])
    } else {
      setDisplayResidents([...first3Residents])
    }
  }, [isCollapsed])

  const handleShowMore = () => {
    setIsCollapased(!isCollapsed)
  }

  return (
    <div className="pt-4 pb-0">
      <div
        className="flex flex-col gap-2 items-start w-full"
        onClick={onRedirect}>
        {displayResidents.map((item: ProgressNotesResidentItem) => (
          <ProgressNotesResidentItem key={item.name} {...item} />
        ))}
      </div>
      {isShowMoreButtonVisible && (
        <ShowMoreButton isCollapsed={isCollapsed} onClick={handleShowMore} />
      )}
    </div>
  )
}

export default ProgressNotesResidentsContainer
