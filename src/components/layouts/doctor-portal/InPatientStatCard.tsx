import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface InPatientStatCardProps {
  label: string
  count: string
  isLoading: boolean
  onClick?: () => void
}
const InPatientStatCard: React.FC<InPatientStatCardProps> = ({
  label,
  count,
  isLoading,
  onClick,
}) => {
  return (
    <Card className="w-full py-4 px-6" onClick={onClick}>
      <CardContent className="p-0 flex  flex-col gap-4">
        <CardTitle className="text-sm text-primary">{label}</CardTitle>
        <CardDescription className="text-2xl text-primary font-bold">
          {isLoading ? <Skeleton className="h-9 w-20" /> : count}
        </CardDescription>
      </CardContent>
    </Card>
  )
}

export default InPatientStatCard
