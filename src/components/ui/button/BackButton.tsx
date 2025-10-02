/*
 * Created Date: January 13th 2025, 10:48:46 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Button, ButtonProps } from '@/components/ui/button'
import { mergeClassNames } from '@/utils/twHelper'

interface IBackButtonProps extends ButtonProps {
  children: ReactNode
  size?: ButtonSizeType
  onClick?: VoidFunctionType
}

const BackButton: React.FC<IBackButtonProps> = ({
  children,
  size = 'full',
  className,
  onClick,
  ...props
}: IBackButtonProps): ReactNode => (
  <Button
    {...props}
    size={size}
    className={mergeClassNames('normal-case font-poppins-bold', className)}
    variant="outline"
    onClick={onClick}>
    {children}
  </Button>
)

export default BackButton
