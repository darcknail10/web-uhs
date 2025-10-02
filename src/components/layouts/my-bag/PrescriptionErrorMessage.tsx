/*
 * Created Date: February 5th 2025, 11:10:44 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { COLOR_CODE } from '@/utils/fixtures'

interface PrescriptionErrorMessageProps {
  children: ReactNode
}

const PrescriptionErrorMessage: FC<PrescriptionErrorMessageProps> = ({
  children,
}) => {
  return (
    <div className="flex items-center gap-2 text-red-500">
      <CircleAlert size={16} fill={COLOR_CODE.ERROR_500} stroke="white" />
      <p className="body-regular !text-xs">{children}</p>
    </div>
  )
}

export default PrescriptionErrorMessage
