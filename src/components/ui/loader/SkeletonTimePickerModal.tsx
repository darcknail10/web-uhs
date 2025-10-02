/*
 * Created Date: April 25th 2025, 5:00:08 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 25th 2025, 11:07:42 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */
import { Skeleton } from '@/components/ui/skeleton'

const SkeletonTimePickerModal: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Array.from({ length: 8 }).map((_, rowIndex) => (
        <div key={rowIndex}>
          <Skeleton className="h-10 w-full rounded-lg bg-stroke" />
        </div>
      ))}
    </div>
  )
}

export default SkeletonTimePickerModal
