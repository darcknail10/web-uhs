import Image from 'next/image'
import ToTransactionDetailIcon from '@/public/images/to-transaction-detail.svg'

import { Card, CardContent } from '../card'

const OnlinePaymentCard = ({
  account_No,
  discharged_Date,
  admission_Date,
  site_Desc,
  account_Type,
  onClick,
}: SoaDataType & { onClick?: () => void }) => {
  return (
    <Card className="flex h-[160px]" onClick={onClick}>
      <CardContent className="p-3 w-full">
        <div className="flex justify-between">
          <div className="flex flex-col">
            <p className="text-xs">Account No.</p>
            <p className="font-bold text-sm">{account_No}</p>
          </div>
          <Image src={ToTransactionDetailIcon} alt="" />
        </div>

        <div className="mt-2 flex gap-6">
          {[
            { label: 'Date of Discharge', value: discharged_Date },
            { label: 'Admission Date', value: admission_Date },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col">
              <p className="text-xs">{label}</p>
              <p className="font-bold text-sm">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-2 flex gap-12">
          {[
            { label: 'Site', value: site_Desc },
            { label: 'Type', value: account_Type },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col">
              <p className="text-xs">{label}</p>
              <p className="font-bold text-sm">{value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default OnlinePaymentCard
