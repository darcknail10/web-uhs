/*
 * Created Date: January 17th 2025, 7:01:52 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 18th 2025, 11:39:24 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

import { Card, CardContent } from '../card'

const DepartmentCard: FC<IDepartmentCardProps> = ({
  department,
  subDepartments,
  services,
  className,
  contentClassName,
}) => {
  return (
    <Card
      className={cn('hover:text-textPrimary hover:border-disabled', className)}>
      <CardContent className={cn('flex p-4 gap-2', contentClassName)}>
        <div className="flex flex-col flex-1 gap-2 text-xs">
          <div className="flex flex-row">
            <div className="flex flex-col flex-1">
              <span className="text-textTertiary caption-regular">
                Department
              </span>
              <span className="bodysub-regular">{department}</span>
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-textTertiary caption-regular">
                Type of Service
              </span>
              {services.map((service, index) => (
                <span className="bodysub-regular" key={index}>
                  {service}
                </span>
              ))}
            </div>
            <div className="flex shrink">
              <Info size={14} className="text-primary" />
            </div>
          </div>
          <div>
            <div className="bodysub-regular">{subDepartments.toString()}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default DepartmentCard
