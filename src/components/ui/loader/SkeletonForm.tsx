/*
 * Created Date: February 19th 2025, 11:44:43 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { Skeleton } from '@/components/ui/skeleton'

interface ISkeletonFormProps {
  rows: number
  columns?: number
}

const SkeletonForm: React.FC<ISkeletonFormProps> = ({
  rows = 10,
  columns = 1,
}) => {
  return (
    <div className="space-y-4 p-6 bg-white rounded-lg shadow-md w-full">
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-4 w-3/4" />

      <div className="mx-2 h-2"></div>

      <div className="w-full space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="flex flex-row gap-3">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton key={colIndex} className="h-8 w-full" />
            ))}
          </div>
        ))}
      </div>

      <div className="mx-2 h-2"></div>

      <Skeleton className="h-10 w-full rounded-md" />
    </div>
  )
}

export default SkeletonForm
