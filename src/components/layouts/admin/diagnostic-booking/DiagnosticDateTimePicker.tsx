import clsx from 'clsx'
import { Label } from '@/components/ui/label'

interface IDiagnosticDateTimePicker {
  label: string
  value: string
  className?: string
}
const DiagnosticDateTimePicker: React.FC<IDiagnosticDateTimePicker> = ({
  label,
  value,
  className,
}) => {
  return (
    <div className={clsx('flex flex-col gap-2', className)}>
      <Label className="cxi-details-label">{label}</Label>
      <p className="text-sm">{value}</p>
    </div>
  )
}

export default DiagnosticDateTimePicker
