/*
 * Created Date: February 6th 2025, 6:44:05 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 28th 2025, 5:02:15 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import CopyButton from '@/components/ui/button/CopyButton'
import SectionHeading from '@/components/ui/custom/SectionHeading'

interface IInformationProps {
  header: string
  value: string
}

interface ITransactionDetailsProps {
  requestNumber?: string
  posNumber?: string
  transactionDate: string
  withCopy?: boolean
}

const Information: React.FC<IInformationProps> = ({
  header,
  value,
}: IInformationProps): ReactNode => (
  <div className="flex flex-col">
    <p className="body-bold">{header}</p>
    <p>{value}</p>
  </div>
)

const TransactionDetails: React.FC<ITransactionDetailsProps> = ({
  requestNumber,
  posNumber,
  transactionDate,
  withCopy = true,
}: ITransactionDetailsProps): ReactNode => (
  <div className="flex flex-row justify-between w-full">
    <div className="flex flex-col gap-2">
      <SectionHeading header="Transaction Details" />
      {requestNumber && (
        <Information header="Request Number" value={`#${requestNumber}`} />
      )}
      {posNumber && <Information header="POS Number" value={`#${posNumber}`} />}
      <Information header="Transaction Date" value={transactionDate} />
    </div>
    {withCopy && (
      <div className="pt-8">
        <CopyButton value={requestNumber ?? ''} />
      </div>
    )}
  </div>
)

export default TransactionDetails
