/*
 * Created Date: December 11th 2024, 11:19:53 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:06:39 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { ReactNode } from 'react'
import Image from 'next/image'
import Logo from '@/public/images/chh-header-logo.svg'

interface ICHHBannerProps {
  width?: number
  height?: number
}

const CHHBanner: React.FC<ICHHBannerProps> = ({
  width,
  height,
}: ICHHBannerProps): ReactNode => (
  <Image width={width} height={height} src={Logo} alt="" />
)

export default CHHBanner
