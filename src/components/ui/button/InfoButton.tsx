/*
 * Created Date: March 11th 2025, 1:47:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 11th 2025, 1:56:15 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import Image from 'next/image'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import CircleInfoIcon from '@/public/icons/self-service/circle-info.svg'

interface IInfoButtonProps {
  className?: string
  onClick: () => void
  width?: number
  height?: number
}

const InfoButton: React.FC<IInfoButtonProps> = ({
  className,
  onClick,
  width,
  height,
}: IInfoButtonProps) => (
  <Button
    variant="plain"
    className={clsx('fit-button', className)}
    onClick={onClick}>
    <Image src={CircleInfoIcon} alt="" width={width} height={height} />
  </Button>
)

export default InfoButton
