/*
 * Created Date: August 6th 2025, 1:11:22 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 6th 2025, 1:47:54 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import NoSearchResultIcon from '@/public/icons/no-search-result.svg'

const SearchCaseRates: React.FC = (): ReactNode => (
  <div className="flex flex-col items-center gap-6 px-6 py-4 w-full">
    <Image
      src={NoSearchResultIcon}
      alt="No search results"
      width={96}
      height={96}
    />
    <h6 className="h6-bold text-grey-500">Search To See Case Rates</h6>
  </div>
)

export default SearchCaseRates
