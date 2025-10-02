/*
 * Created Date: June 24th 2025, 5:07:43 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 25th 2025, 12:08:09 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import InPatientInfoBadge from '@/components/ui/badge/InPatientInfoBadge'

interface ITagListProps {
  tagList: string[]
}

const TagList: React.FC<ITagListProps> = ({
  tagList,
}: ITagListProps): ReactNode => (
  <div className="flex gap-1.5 pt-1">
    {tagList.map((tag: string) => (
      <InPatientInfoBadge key={tag} label={tag} />
    ))}
  </div>
)

export default TagList
