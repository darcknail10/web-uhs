/*
 * Created Date: December 11th 2024, 10:34:24 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 18th 2025, 11:07:59 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { Button, ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ILoginButtonProps extends ButtonProps {
  size?: ButtonSizeType
  loading?: boolean
}

const LoginButton: React.FC<ILoginButtonProps> = ({
  size = 'default',
  loading,
  className,
  ...props
}: ILoginButtonProps): ReactNode => (
  <Button
    size={size}
    {...props}
    className={cn('h-[48px] normal-case rounded-xl h6-bold', className)}>
    {loading ? <Loader2 className="animate-spin" /> : 'Log in'}
  </Button>
)

export default LoginButton
