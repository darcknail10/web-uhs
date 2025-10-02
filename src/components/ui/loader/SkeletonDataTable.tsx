/*
 * Created Date: February 19th 2025, 2:06:55 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */
import { Skeleton } from '@/components/ui/skeleton'

interface ISkeletonDataTableProps {
  rows?: number
  columns?: number
}

const SkeletonDataTable: React.FC<ISkeletonDataTableProps> = ({
  rows = 10,
  columns = 5,
}) => {
  return (
    <div className="w-full overflow-hidden">
      {/* Table Header Skeleton */}
      <div className="flex bg-gray-100 px-4 py-3">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} className="h-6 w-1/5 mx-2" />
        ))}
      </div>

      {/* Table Rows Skeleton */}
      <div className="divide-y">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="flex px-4 py-3">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton key={colIndex} className="h-6 w-1/5 mx-2" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SkeletonDataTable
