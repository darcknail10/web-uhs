/*
 * Created Date: April 28th 2025, 4:59:09 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 28th 2025, 5:01:26 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import CopyIcon from '@/public/icons/copy.svg'

interface ICopyButtonProps {
  value: string
}

const CopyButton: React.FC<ICopyButtonProps> = ({
  value,
}: ICopyButtonProps): ReactNode => (
  <Button
    variant="plain"
    className="flex flex-row gap-1 body-bold"
    onClick={() => navigator.clipboard.writeText(value)}>
    <Image src={CopyIcon} alt="" />
    <p>Copy</p>
  </Button>
)

export default CopyButton
