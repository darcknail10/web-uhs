/*
 * Created Date: March 11th 2025, 11:06:08 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 11th 2025, 11:07:19 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

const LoadingSpinner: React.FC = (): ReactNode => (
  <div className="self-center mt-4">
    <Loader2 className="animate-spin" />
  </div>
)

export default LoadingSpinner
