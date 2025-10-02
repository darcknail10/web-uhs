/*
 * Created Date: July 2nd 2025, 5:29:34 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 2nd 2025, 5:37:46 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

interface IPendingProgressNotes {
  count: number
}

const PendingProgressNotes: React.FC<IPendingProgressNotes> = ({
  count,
}: IPendingProgressNotes): ReactNode => (
  <div className="bg-lightYellow rounded-lg px-2.5 py-2">
    <p className="body-regular">
      Pending Progress Notes: You have{' '}
      <span className="font-bold text-red-500">{count}</span> pending progress
      notes for approval.
    </p>
  </div>
)

export default PendingProgressNotes
