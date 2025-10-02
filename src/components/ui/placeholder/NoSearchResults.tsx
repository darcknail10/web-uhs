/*
 * Created Date: January 19th 2025, 12:34:06 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: August 6th 2025, 1:20:34 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import NoSearchResultIcon from '@/public/icons/no-search-result.svg'

interface INoSearchResultsProps {
  message?: string
  minHeight?: number
}

const NoSearchResults: React.FC<INoSearchResultsProps> = ({
  message,
  minHeight = 646,
}: INoSearchResultsProps): ReactNode => {
  const imageSize = 120

  return (
    <div
      className={cn(
        'flex justify-center items-center',
        `min-h-[${minHeight}}]`,
      )}>
      <div className="flex flex-col gap-4 p-4 justify-center items-center">
        <Image
          src={NoSearchResultIcon}
          alt="No search results"
          width={imageSize}
          height={imageSize}
        />
        <h6 className="h6-bold text-grey-500">No Search Results</h6>
        <p className="bodysub-regular text-grey-500">
          {message ||
            'Oops! No results found. Try adjusting your search or exploring other options.'}
        </p>
      </div>
    </div>
  )
}

export default NoSearchResults
