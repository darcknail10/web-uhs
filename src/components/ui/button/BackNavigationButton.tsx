/*
 * Created Date: December 27th 2024, 1:26:26 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:38:28 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { ArrowLeft } from 'lucide-react'

const BackNavigationButton: React.FC<IBackButtonProps> = ({
  onClick,
}): ReactNode => {
  const router: NextRouter = useRouter()

  const handleOnClick = () => {
    if (onClick) {
      onClick()
    } else {
      router.back()
    }
  }

  return (
    <button
      className="flex gap-2.5 items-center text-sm tracking-wide text-primary whitespace-nowrap max-w-[105px] pl-2"
      aria-label="Go back"
      onClick={handleOnClick}>
      <div>
        <ArrowLeft />
      </div>
      <div>Back</div>
    </button>
  )
}

export default BackNavigationButton
