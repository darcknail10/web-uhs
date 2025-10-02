/*
 * Created Date: January 17th 2025, 1:04:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 8:40:06 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC } from 'react'
import HMOListCard from '@/components/ui/card/HMOListCard'

interface ISearchHMOListProps {
  data: HmoType[]
}

const SearchHMOList: FC<ISearchHMOListProps> = ({ data }) => (
  <div className="search-list-grid">
    {data.map(hmo => (
      <HMOListCard
        key={`room-list-${hmo.insuranceCode}`}
        name={hmo.name}
        id={hmo.insuranceCode}
      />
    ))}
  </div>
)

export default SearchHMOList
