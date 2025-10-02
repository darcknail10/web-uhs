/*
 * Created Date: April 25th 2025, 6:15:40 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 23rd 2025, 6:13:16 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'

const DiagnosticInfo: React.FC<IDiagnosticInfoProps> = ({
  imageSource,
  label,
  value,
}: IDiagnosticInfoProps): ReactNode => (
  <div className="border-b border-b-stroke py-6">
    <div className="flex flex-row gap-4">
      <div>
        <Image src={imageSource} alt="" width={40} height={40} />
      </div>
      <div>
        <p className="bodysub-regular">{label}</p>
        <p className="body-bold">{value}</p>
      </div>
    </div>
  </div>
)

export default DiagnosticInfo
