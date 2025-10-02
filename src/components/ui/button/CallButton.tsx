/*
 * Created Date: January 7th 2025, 5:24:09 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:03:30 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CallButton: React.FC = (): ReactNode => (
  <Button className="rounded-lg">
    <Phone fill="white" />
    Call
  </Button>
)

export default CallButton
