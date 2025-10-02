/*
 * Created Date: January 9th 2025, 11:18:01 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: May 8th 2025, 11:17:20 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { ReactElement } from 'react'
import { Loader2 } from 'lucide-react'
import { mergeClassNames } from '@/utils/twHelper'

import { Button, ButtonProps } from '../button'

interface ISubmitButtonProps extends ButtonProps {
  children: React.ReactNode
  size?: ButtonSizeType
  loading?: boolean
}

const SubmitButton = ({
  children,
  size = 'full',
  loading,
  className,
  type = 'submit',
  ...props
}: ISubmitButtonProps): ReactElement => (
  <Button
    {...props}
    type={type}
    size={size}
    className={mergeClassNames('normal-case h6-bold rounded-xl', className)}>
    {loading ? <Loader2 className="animate-spin" /> : children}
  </Button>
)

export default SubmitButton
