/*
 * Created Date: April 29th 2025, 11:35:47 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: May 13th 2025, 1:53:53 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode } from 'react'
import SkeletonList from '@/components/ui/loader/SkeletonList'

import DiagnosticsBookingSummaryItem from './OrderSummaryItem'

interface IDiagnosticsBookingSummarySectionProps {
  title: string
  data: AdminDxBookingRecomputeBookedRequestType[]
  loading?: boolean
}

const DiagnosticsBookingSummarySection: React.FC<
  IDiagnosticsBookingSummarySectionProps
> = ({ title, data, loading = false }): ReactNode => (
  <div className="space-y-2">
    <h3 className="body-bold">{title}</h3>
    {loading ? (
      <SkeletonList rows={3} columns={2} />
    ) : (
      <div className="space-y-1">
        {data.length > 0 && !loading
          ? data.map(({ service, price }, key) => (
              <DiagnosticsBookingSummaryItem
                key={key}
                name={service}
                amount={price}
              />
            ))
          : '-'}
      </div>
    )}
  </div>
)

export default DiagnosticsBookingSummarySection
