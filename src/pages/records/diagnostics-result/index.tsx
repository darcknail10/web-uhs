/*
 * Created Date: January 21st 2025, 5:44:40 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 13th 2025, 11:30:00 am
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticsAndServicesList from '@/components/layouts/services/DiagnosticsAndServicesList'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { getRecordsDiagnosticsResultDepartment } from '@/services/recordsService'
import useRecordStore from '@/state/useRecordsStore'
import { BRANCH } from '@/utils/fixtures'

const MedicalRecords = () => {
  const router = useRouter()
  const setRecordActiveTab = useRecordStore(state => state.setRecordActiveTab)
  const recordActiveTab = useRecordStore(state => state.recordActiveTab)
  const [selectedTab, setSelectedTab] = useState<string>(
    recordActiveTab || BRANCH.CEBU,
  )
  const [selectedTabValue, setSelectedTabValue] = useState<string | number>()
  const [sites, setSites] = useState<{ [key: string]: number } | undefined>({})
  const [isLoading, seIsloading] = useState(false)
  const [diagnosticsList, setDiagnosticList] = useState<
    NewSortValueDataType[] | undefined
  >([])

  useEffect(() => {
    const fetchApi = async () => {
      seIsloading(true)
      const siteResponse = await getRecordsDiagnosticsResultDepartment()
      seIsloading(false)

      delete siteResponse?.filterRefId['All']
      setDiagnosticList(siteResponse?.departments)
      setSites(siteResponse?.filterRefId)
      setSelectedTabValue(1)
    }

    fetchApi()
  }, [])

  let filteredServices = diagnosticsList

  if (selectedTabValue && selectedTabValue != '0') {
    filteredServices = diagnosticsList?.filter(item => {
      return (
        item.siteIds?.includes(Number(selectedTabValue)) ||
        item.siteId === selectedTabValue
      )
    })
  }

  if (isLoading) {
    return (
      <div className="self-center mt-4 w-full h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  return (
    <ContentContainer
      title="Diagnostics Result"
      hasTitleButton={false}
      onBack={() => {
        router.back()
        setRecordActiveTab('')
      }}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3">
      <p className="-ml-2 text-grey-500 text-[16px]">
        Pick the healthcare service you’re looking for
      </p>
      <FilterSelection
        selectionValues={Object.values(sites || {})}
        selectionOptions={Object.keys(sites || {})}
        activeSelection={selectedTab}
        onSelect={(name, value) => {
          setRecordActiveTab(name)
          setSelectedTabValue(value)
          setSelectedTab(name)
        }}
      />
      <DiagnosticsAndServicesList
        keyPrefix="diagnostics-and-services"
        listItems={filteredServices || []}
        site={selectedTab}
      />
    </ContentContainer>
  )
}

export default MedicalRecords
