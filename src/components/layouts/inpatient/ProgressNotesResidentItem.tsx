/*
 * Created Date: July 3rd 2025, 6:00:23 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 6:11:36 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { CircleCheck } from 'lucide-react'
import { Colors } from '@/fixtures/colors'
import ResidentIcon from '@/public/icons/doki/resident.svg'

const ProgressNotesResidentItem: React.FC<ProgressNotesResidentItem> = ({
  name,
  hasNotes,
}: ProgressNotesResidentItem): ReactNode => (
  <div className="flex items-center gap-1">
    <Image src={ResidentIcon} alt="" />
    <p className="bodysub-regular text-secondary">{name}</p>
    {hasNotes && (
      <CircleCheck stroke={Colors.success500} width={14} height={14} />
    )}
  </div>
)

export default ProgressNotesResidentItem
