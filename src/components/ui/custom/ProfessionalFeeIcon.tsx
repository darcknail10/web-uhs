/*
 * Created Date: June 20th 2025, 12:19:11 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 10:18:58 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'
import { Check } from 'lucide-react'

interface IProfessionalFeeIconProps {
  mode: ProfessionalFeeModeType
}

const getIcon = (mode: ProfessionalFeeModeType): ReactNode | null => {
  if (mode === 'OK') {
    return <Check width={12} height={12} color="white" />
  }

  if (['PF', 'PF OK'].includes(mode)) {
    return <p className="text-[10px] text-white">{mode}</p>
  }

  return null
}

const ProfessionalFeeIcon: React.FC<IProfessionalFeeIconProps> = ({
  mode,
}: IProfessionalFeeIconProps): ReactNode => (
  <div
    className={clsx('flex justify-center items-center rounded-lg h-5', {
      'bg-success-500': ['OK', 'PF OK'].includes(mode),
      'bg-rescheduleYellow': mode === 'PF',
      'w-12': mode === 'PF OK',
      'w-7': mode !== 'PF OK',
    })}>
    {getIcon(mode)}
  </div>
)

export default ProfessionalFeeIcon
