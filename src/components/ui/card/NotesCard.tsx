/*
 * Created Date: February 3rd 2025, 8:42:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 21st 2025, 5:28:29 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface INotesCardProps {
  notes?: string
}

const NotesCard: React.FC<INotesCardProps> = ({
  notes,
}: INotesCardProps): ReactNode => (
  <Card className="no-hover-card">
    <CardContent className="card-content">
      <div className="flex flex-col gap-3 text-xs">
        <p className="bodysub-regular">Notes</p>
        <div className="bg-grey-50 rounded-lg p-[10px]">
          <p>{notes}</p>
        </div>
      </div>
    </CardContent>
  </Card>
)

export default NotesCard
