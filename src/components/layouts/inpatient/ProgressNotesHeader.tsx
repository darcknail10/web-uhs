/*
 * Created Date: July 7th 2025, 10:15:32 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 24th 2025, 2:45:58 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface IProgressNotesHeaderProps {
  residentName: string
  eventTime: string
  handleCommentButtonClick: () => void
}

const ProgressNotesHeader: React.FC<IProgressNotesHeaderProps> = ({
  residentName,
  eventTime,
  handleCommentButtonClick,
}): ReactNode => {
  return (
    <div className="flex justify-between items-start pb-2 border-b border-b-stroke">
      <div className="flex flex-col">
        <p className="uppercase body-semibold">{residentName}</p>
        <p className="bodysub-regular">{eventTime}</p>
      </div>
      <Button
        variant="plain"
        className="flex items-start p-0 body-bold text-primary w-fit h-fit"
        onClick={handleCommentButtonClick}>
        Comments
      </Button>
    </div>
  )
}

export default ProgressNotesHeader
