/*
 * Created Date: January 24th 2025, 8:57:12 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: August 30th 2025, 3:52:53 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import { DiagnosticResultTableData } from '@/components/layouts/records/diagnostic-results/DiagnosticResultTableData'
import SearchBar from '@/components/ui/input/SearchBar'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { getDiagnosticsResults } from '@/services/recordsService'
import {} from '@/services/recordsService'
import useAuthStore from '@/state/useAuthStore'
import useRecordStore from '@/state/useRecordsStore'
import {
  BRANCH,
  DATETIME_FORMAT,
  RECORD_BRANCH_LIST,
  SITE,
} from '@/utils/fixtures'

const DiagnosticServiceDetailsPage = () => {
  const router: NextRouter = useRouter()
  const params = router.query
  const user = useAuthStore(state => state.user)
  const setRecordActiveTab = useRecordStore(state => state.setRecordActiveTab)
  const recordActiveTab = useRecordStore(state => state.recordActiveTab)

  const [selectedTab, setSelectedTab] = useState<string>(
    recordActiveTab || BRANCH.CEBU,
  )
  const [isLoading, setIsLoading] = useState(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const [medicalRecords, setMedicalRecords] = useState<DiagnosticsResult[]>([])

  useEffect(() => {
    const fetchApi = async () => {
      setIsLoading(true)
      const response = await getDiagnosticsResults({
        patientId: user?.patientId || '',
        department: params.departmentName || '',
        departmentId: params.departmentId?.toString() || '',
      })
      setIsLoading(false)

      if (response && response.length) {
        setMedicalRecords(response)
      }
    }

    fetchApi()
  }, [])

  let filteredMedicalRecords: DiagnosticsResult[] = useMemo(() => [], [])
  if (searchValue) {
    filteredMedicalRecords = medicalRecords.filter(item => {
      const searchKey = `${item?.dept_description}${item?.product_name}${item?.exam_Description}${item?.date_Performed}${item?.Date_Performed}${item.date_Exam}`
      return searchKey
        .toLocaleLowerCase()
        .includes(searchValue.toLocaleLowerCase())
    })
  }

  const filterForTab = (
    recordsList: DiagnosticsResult[],
    selectedTab: string,
  ) => {
    return recordsList.filter(item => {
      return (
        [item.site, item.SITE].includes(SITE[selectedTab]) ||
        (SITE[selectedTab] === SITE[BRANCH.MEDICAL_MALL] &&
          [item.site, item.SITE].includes(SITE[BRANCH.MEDICAL_MALL_Z]))
      )
    })
  }

  filteredMedicalRecords = useMemo(() => {
    if (searchValue) {
      return filterForTab(filteredMedicalRecords, selectedTab)
    }

    return filterForTab(medicalRecords, selectedTab)
  }, [filteredMedicalRecords, selectedTab, medicalRecords, searchValue])

  if (isLoading) {
    return (
      <div className="self-center mt-4 w-full h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  return (
    <ContentContainer
      title={params.departmentName?.toString()}
      hasTitleButton={false}
      className="content-container"
      contentClassName="p-4 gap-4">
      <SearchBar
        className="w-full"
        placeholder="Search"
        onSearch={setSearchValue}
      />
      <FilterSelection
        selectionOptions={RECORD_BRANCH_LIST}
        activeSelection={selectedTab}
        onSelect={name => {
          setRecordActiveTab(name)
          setSelectedTab(name)
        }}
      />
      <DiagnosticResultTableData
        departmentName={params.departmentName?.toString() || ''}
        departmentId={params.departmentId?.toString() || ''}
        isSearching={Boolean(searchValue)}
        tableData={filteredMedicalRecords}
        dateTimeFormat={DATETIME_FORMAT.SHORTMONTHNAME_DATE_YEAR_HH_MM}
      />
    </ContentContainer>
  )
}

export default DiagnosticServiceDetailsPage
