/*
 * Created Date: January 9th 2025, 4:16:20 pm
 * Author: Kirby Lopez
 * Last Modified: January 10th 2025, 12:06:51 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import Logo from '@/public/images/chh-logo.svg'

interface ICHHLogoProps {
  width?: number
  height?: number
}

const CHHLogo: React.FC<ICHHLogoProps> = ({
  width,
  height,
}: ICHHLogoProps): ReactNode => (
  <Image width={width} height={height} src={Logo} alt="CHH Logo" />
)

export default CHHLogo
