/*
 * Created Date: April 29th 2025, 11:36:49 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 29th 2025, 5:18:12 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode } from 'react'
import { formatAmount } from '@/utils/stringHelper'

interface IDiagnosticsBookingSummaryItemProps {
  name: string
  amount: number
}

const DiagnosticsBookingSummaryItem: React.FC<
  IDiagnosticsBookingSummaryItemProps
> = ({ name, amount }): ReactNode => (
  <div className="flex justify-between text-sm">
    <p>{name}</p>
    <p>{formatAmount(amount)}</p>
  </div>
)
export default DiagnosticsBookingSummaryItem
