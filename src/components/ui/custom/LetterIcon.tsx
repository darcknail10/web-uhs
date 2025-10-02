/*
 * Created Date: June 20th 2025, 2:36:37 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 20th 2025, 3:45:06 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'

interface ILetterIconProps {
  letter: string
}

const LetterIcon: React.FC<ILetterIconProps> = ({
  letter,
}: ILetterIconProps): ReactNode => {
  const transformedLetter: string = letter.toUpperCase()

  return (
    <div
      className={clsx(
        'letter-circle flex justify-center items-center text-textPrimary',
        { 'bg-iconBackground-1': ['A', 'K', 'U'].includes(transformedLetter) },
        { 'bg-iconBackground-2': ['B', 'L', 'V'].includes(transformedLetter) },
        { 'bg-iconBackground-3': ['C', 'M', 'W'].includes(transformedLetter) },
        { 'bg-iconBackground-4': ['D', 'N', 'X'].includes(transformedLetter) },
        { 'bg-iconBackground-5': ['E', 'O', 'Y'].includes(transformedLetter) },
        { 'bg-iconBackground-6': ['F', 'P', 'Z'].includes(transformedLetter) },
        { 'bg-iconBackground-7': ['G', 'Q'].includes(transformedLetter) },
        { 'bg-iconBackground-8': ['H', 'R'].includes(transformedLetter) },
        { 'bg-iconBackground-9': ['I', 'S'].includes(transformedLetter) },
        { 'bg-iconBackground-10': ['J', 'T'].includes(transformedLetter) },
      )}>
      {transformedLetter}
    </div>
  )
}

export default LetterIcon
