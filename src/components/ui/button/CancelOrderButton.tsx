/*
 * Created Date: February 6th 2025, 12:47:21 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 4th 2025, 6:56:45 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { CircleX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Colors } from '@/fixtures/colors'

interface ICancelOrderButtonProps {
  onClick: () => void
  label?: string
}

const CancelOrderButton: React.FC<ICancelOrderButtonProps> = ({
  label = 'Order',
  onClick,
}: ICancelOrderButtonProps): ReactNode => (
  <Button
    variant="plain"
    className="flex flex-row text-error-500"
    onClick={onClick}>
    <CircleX stroke={Colors.error500} size={24} />
    <p className="body-bold">{`Cancel ${label}`}</p>
  </Button>
)

export default CancelOrderButton
