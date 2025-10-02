/*
 * Created Date: April 1st 2025, 12:11:37 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 23rd 2025, 6:14:56 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

interface IDiagnosticsBookingNotesProps {
  notes: string
}

const DiagnosticsBookingNotes: React.FC<IDiagnosticsBookingNotesProps> = ({
  notes,
}: IDiagnosticsBookingNotesProps): ReactNode => (
  <div className="flex flex-col py-4 border-b border-stroke">
    <h6 className="h6-bold">Notes</h6>
    <div className="bg-gray-50 p-2.5">
      <p className="bodysub-regular">{notes}</p>
    </div>
  </div>
)

export default DiagnosticsBookingNotes
