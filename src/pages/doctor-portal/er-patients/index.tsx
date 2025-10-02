/*
 * Created Date: June 19th 2025, 11:59:14 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 12th 2025, 12:41:37 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import ERPatientsLayout from '@/components/layouts/er-patient/ERPatientsLayout'
import SortPatientListButton from '@/components/ui/button/SortPatientListButton'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import OptionsDropdown from '@/components/ui/dropdown/OptionsDropdown'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import {
  DOCTOR_SIDEBAR_OPTION,
  ER_PATIENT_STATUS_MAP,
  ER_PATIENT_STATUS_OPTIONS,
  PATIENT_STATUS_VALUE,
  SEARCH_PLACEHOLDER,
} from '@/fixtures/doki'
import { getERPatientsList } from '@/services/erPatientService'
import { BRANCH, SITE } from '@/utils/fixtures'
import { sortListByKey } from '@/utils/listHelper'

const ERPatientsPage: React.FC = (): ReactNode => {
  const [data, setData] = useState<ERPatientType[]>([])
  const [displayData, setDisplayData] = useState<ERPatientType[]>([])
  const [selectedSite, setSelectedSite] = useState<string>(BRANCH.CEBU)
  const [selectedStatus, setSelectedStatus] = useState<string>(
    PATIENT_STATUS_VALUE.ALL,
  )
  const [sortMode, setSortMode] = useState<SortingModeType>('desc')
  const [searchString, setSearchString] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const sites: string[] = [BRANCH.CEBU, BRANCH.MANDAUE]

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await getERPatientsList()
      const patientsList: ERPatientType[] =
        data?.doki_er_pf_list_model_lists || []
      const sortedPatientList: ERPatientType[] = sortListByKey(
        sortListByKey(sortListByKey(patientsList, 'middle_name'), 'first_name'),
        'last_name',
      )

      setData([...sortedPatientList])
      setDisplayData(
        sortedPatientList.filter(
          (item: ERPatientType) => item.site === SITE[selectedSite],
        ),
      )

      setIsLoading(false)
    }

    fetchData()
  }, [])

  useEffect(() => {
    // filter by site
    let filteredData: ERPatientType[] = data.filter(
      (item: ERPatientType) => item.site === SITE[selectedSite],
    )

    // filter by admission status
    if (selectedStatus !== PATIENT_STATUS_VALUE.ALL) {
      filteredData = filteredData.filter(
        (item: ERPatientType) => item.admission_status === selectedStatus,
      )
    }

    // filter using search string for name
    if (searchString.length > 0) {
      const transformSearchString: string = searchString.toLowerCase()
      filteredData = filteredData.filter((item: ERPatientType) =>
        `${item.last_name} ${item.first_name} ${item.middle_name}`
          .toLowerCase()
          .includes(transformSearchString),
      )
    }

    // sort according to admission date
    filteredData = sortListByKey(filteredData, 'admission_date_iso', sortMode)

    setDisplayData([...filteredData])
  }, [selectedSite, selectedStatus, searchString, sortMode])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.ER_PATIENTS}
      hasTitleButton={false}
      className="content-container">
      <div className="patient-list-filter-container">
        <FilterSelection
          selectionOptions={sites}
          activeSelection={selectedSite}
          onSelect={setSelectedSite}
        />
        <OptionsDropdown
          selectedOption={selectedStatus}
          selectOption={setSelectedStatus}
          options={ER_PATIENT_STATUS_OPTIONS}
          statusMap={ER_PATIENT_STATUS_MAP}
          labelPrefix="Status"
        />
      </div>
      <div className="py-3.5">
        <SearchBar
          className="w-full"
          placeholder={SEARCH_PLACEHOLDER.NAME}
          onSearch={handleSearch}
        />
      </div>
      <div className="sort-patient-button-list-container">
        <SortPatientListButton
          label="Sort by Admission Date and Time"
          value={sortMode}
          onChange={setSortMode}
        />
      </div>
      {displayData.length > 0 ? (
        <>
          <ERPatientsLayout data={displayData} />
          <NothingFollows />
        </>
      ) : (
        <NoSearchResults />
      )}
    </ContentContainer>
  )
}

export default ERPatientsPage
