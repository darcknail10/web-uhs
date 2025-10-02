import { useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import OnlinePaymentList from '@/components/layouts/self-services/online-payment/OnlinePaymentList'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { getAllSoa } from '@/services/soaService'
import useAuthStore from '@/state/useAuthStore'
import { BRANCH, BRANCH_LIST } from '@/utils/fixtures'

const OnlinePayment = () => {
  const [selectedTab, setSelectedTab] = useState<string>(BRANCH.ALL)
  const [soaRecords, setSoaRecords] = useState<SoaDataType[]>([])
  const user = useAuthStore(state => state.user)

  const fetchSoaRecords = async () => {
    const response = await getAllSoa({ patientId: user?.patientId ?? '' })
    setSoaRecords(response)
  }

  useEffect(() => {
    if (user?.patientId) {
      fetchSoaRecords()
    }
  }, [user?.patientId]) // Re-run when patientId becomes available

  const filteredSoaRecords =
    selectedTab === BRANCH.ALL
      ? soaRecords
      : soaRecords.filter(soa => soa.site_Desc === selectedTab)

  return (
    <ContentContainer
      title="Online Payment"
      className="content-container"
      hasTitleButton={false}>
      <span className="text-gray-500">
        Pay for medical services securely with our online payment system.
      </span>
      <FilterSelection
        selectionOptions={BRANCH_LIST}
        activeSelection={selectedTab}
        onSelect={setSelectedTab}
      />
      <OnlinePaymentList
        hasTransaction={filteredSoaRecords.length > 0}
        transactions={filteredSoaRecords}
      />
    </ContentContainer>
  )
}

export default OnlinePayment
