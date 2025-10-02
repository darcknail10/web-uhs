import { FC, ReactNode } from 'react'
import router from 'next/router'
import OnlinePaymentCard from '@/components/ui/card/OnlinePaymentCard'
import OnlinePaymentEmptyState from '@/components/ui/placeholder/OnlinePaymentEmptyState'
import useAccountPayment from '@/state/useAccountPayment'
import useRecordStore from '@/state/useRecordsStore'
import { INITIATED_FROM, PAGE_URL } from '@/utils/fixtures'

const OnlinePaymentList: FC<IOnlinePaymentList> = ({
  hasTransaction,
  transactions,
}): ReactNode => {
  const { setDownloadSoaForView } = useRecordStore()
  const setInitiatedFrom = useAccountPayment(state => state.setInitiatedFrom)
  const onNavigateTo = (soaData: SoaDataType) => (): void => {
    setDownloadSoaForView(soaData)
    setInitiatedFrom(INITIATED_FROM.ONLINE_PAYMENT)
    router.push(PAGE_URL.E_SOA_DOWNLOADS)
  }

  return (
    <div className="w-full">
      {hasTransaction ? (
        <div className="flex flex-col gap-2">
          {transactions.map((soa: SoaDataType) => (
            <OnlinePaymentCard
              key={`${soa.account_No}-${soa.admission_Status}`}
              {...soa}
              onClick={onNavigateTo(soa)}
            />
          ))}
        </div>
      ) : (
        <div className="w-full p-5 flex flex-col text-center justify-center">
          <OnlinePaymentEmptyState />
        </div>
      )}
    </div>
  )
}

export default OnlinePaymentList
