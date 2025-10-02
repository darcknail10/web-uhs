/*
 * Created Date: April 25th 2025, 6:01:34 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 23rd 2025, 6:14:28 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Link from 'next/link'
import router from 'next/router'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import AppointmentStatus from '@/components/layouts/self-services/transaction-confirmation/AppointmentStatus'
import DiagnosticInfo from '@/components/layouts/self-services/transaction-confirmation/DiagnosticInfo'
import TransactionDetails from '@/components/layouts/self-services/TransactionDetails'
import { Button } from '@/components/ui/button'
import ContactDetails from '@/components/ui/custom/ContactDetails'
import { getDisplayStatus } from '@/lib/utils'
import { PAGE_URL } from '@/utils/fixtures'

interface ITransactionConfirmationContainerProps {
  title: string
  status: string
  clinicLocation: string
  informationList: IDiagnosticInfoProps[]
  requestNumber?: string
  transactionDate: string
  withCopy?: boolean
  withFooter?: boolean
  children: ReactNode
}

const TransactionConfirmationContainer: React.FC<
  ITransactionConfirmationContainerProps
> = ({
  title,
  status,
  clinicLocation,
  informationList,
  requestNumber,
  transactionDate,
  withCopy = true,
  withFooter = true,
  children,
}: ITransactionConfirmationContainerProps) => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)

  const handleCollapseClick = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-row justify-between items-center">
        <h5 className="h5-bold">{title}</h5>
        <Button
          variant="plain"
          className="fit-button"
          onClick={handleCollapseClick}>
          {isCollapsed ? <ChevronUp /> : <ChevronDown />}
        </Button>
      </div>
      <AppointmentStatus
        status={getDisplayStatus(status)}
        messageProp={clinicLocation}
      />
      <div
        className={clsx('flex flex-col gap-1 border-t border-t-stroke p-4', {
          hidden: !isCollapsed,
        })}>
        <h6 className="h6-bold">Appointment Details</h6>
        {informationList.map((item: IDiagnosticInfoProps) => (
          <DiagnosticInfo key={item.label} {...item} />
        ))}

        {children}

        <div className="py-4 pt-0">
          <TransactionDetails
            requestNumber={requestNumber}
            transactionDate={transactionDate}
            withCopy={withCopy}
          />
        </div>

        {withFooter && <ContactDetails />}
      </div>

      {withFooter && (
        <div className="flex flex-col gap-12">
          <Button
            className="py-4 rounded-xl normal-case w-full"
            onClick={() => router.push(PAGE_URL.HOME)}>
            <h6 className="h6-bold">Back to homepage</h6>
          </Button>
          <p className="body-regular text-center">
            {`By continuing to use the app, you acknowledge that you have read and agree Chong Hua Hospital’s `}
            <Link href="/terms-and-conditions" className="text-primary">
              Terms & Conditions
            </Link>
          </p>
        </div>
      )}
    </div>
  )
}

export default TransactionConfirmationContainer
