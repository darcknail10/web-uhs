import Image from 'next/image'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PaymentOptions from '@/public/images/payment-options.svg'
import { formatAmount } from '@/utils/stringHelper'

interface PaymentCheckoutDetailsProps {
  patientName: string
  patientNo: string
  accountNo: string
  description: string
  amount: number | null
  onClickContinue: () => void
  isProcessing: boolean
}

interface DetailProps {
  label: string
  value: string
  className?: string
}

const Detail: React.FC<DetailProps> = ({ label, value, className = '' }) => (
  <div className={`grid grid-cols-2 ${className}`}>
    <div className="body-regular">{label}</div>
    <div className="bold-end">{value}</div>
  </div>
)

const PaymentCheckoutDetails = ({
  patientName,
  patientNo,
  accountNo,
  description,
  amount,
  onClickContinue,
  isProcessing,
}: PaymentCheckoutDetailsProps) => {
  return (
    <div className="grid gap-10">
      <h5 className="h5-bold pt-10">Account Details</h5>
      <Detail label="Patient Name" value={patientName} />
      <Detail label="Patient No" value={patientNo} />
      {accountNo && <Detail label="Account No." value={accountNo} />}
      <div className="grid grid-cols-2 border-solid border-t-[1px] primary-stroke">
        <div className="h6-bold mt-4">Payment Summary</div>
      </div>
      <Detail
        className="border-solid border-b-[1px] primary-stroke pb-4"
        label={description}
        value={`₱ ${formatAmount(amount ?? 0, false)}`}
      />
      <div className="grid grid-cols-2">
        <div className="h6-semibold">Total</div>
        <div className="bold-end !text-xl">{`₱ ${formatAmount(amount ?? 0, false)}`}</div>
      </div>
      <div className="mt-8 pb-8 grid grid-rows-2 border-solid border-b-[1px] primary-stroke">
        <div className="h6-bold mt-4">Accepted Payment Options</div>
        <Image src={PaymentOptions} alt="hmo-banner" />
      </div>
      <div className="pb-8 flex w-full justify-center items-center">
        <Button
          disabled={isProcessing}
          onClick={onClickContinue}
          size="icon"
          className="font-poppins-bold w-full h-9 normal-case rounded-lg">
          {isProcessing && <Loader2 className="animate-spin" />}
          Continue
        </Button>
      </div>
    </div>
  )
}

export default PaymentCheckoutDetails
