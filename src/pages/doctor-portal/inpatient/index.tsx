/*
 * Created Date: June 19th 2025, 10:20:49 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 12th 2025, 12:42:35 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import InPatientFloorLayout from '@/components/layouts/inpatient/InPatientFloorLayout'
import SortPatientListButton from '@/components/ui/button/SortPatientListButton'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import OptionsDropdown from '@/components/ui/dropdown/OptionsDropdown'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import ErrorHandlingModal from '@/components/ui/modal/ErrorHandlingModal'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import {
  DOCTOR_SIDEBAR_OPTION,
  INPATIENT_STATUS_MAP,
  INPATIENT_STATUS_OPTIONS,
  PATIENT_STATUS_VALUE,
  SEARCH_PLACEHOLDER,
} from '@/fixtures/doki'
import { getInpatientList } from '@/services/inpatientService'
import { BRANCH, SITE } from '@/utils/fixtures'
import {
  sortByAscendingFloors,
  sortByDescendingFloors,
} from '@/utils/inpatient'
import { sortListByKey } from '@/utils/listHelper'

const InPatientListPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const statusParam: string =
    (router.query.status as string) || PATIENT_STATUS_VALUE.ALL

  const [data, setData] = useState<InPatientDetailsType[]>([])
  const [displayData, setDisplayData] = useState<InPatientDetailsType[]>([])
  const [selectedSite, setSelectedSite] = useState<string>(BRANCH.CEBU)
  const [selectedStatus, setSelectedStatus] = useState<string>(statusParam)
  const [floorSortMode, setFloorSortMode] = useState<SortingModeType>('asc')
  const [searchString, setSearchString] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  const sites: string[] = [BRANCH.CEBU, BRANCH.MANDAUE]

  useEffect(() => {
    if (!router.isReady) {
      return
    }

    const fetchData = async () => {
      const { data: InpatientListData, is_ok } = await getInpatientList()
      const sortData: InPatientDetailsType[] = sortListByKey(
        sortListByKey(
          sortListByKey(InpatientListData, 'middle_name'),
          'first_name',
        ),
        'last_name',
      )

      if (!is_ok) {
        setIsModalOpen(true)
      } else {
        setData([...sortData])
        setDisplayData(
          sortData.filter((item: InPatientDetailsType) => {
            if (statusParam === PATIENT_STATUS_VALUE.ALL) {
              return item.site === SITE[selectedSite]
            } else {
              return (
                item.site === SITE[selectedSite] &&
                item.admission_status === statusParam
              )
            }
          }),
        )
      }

      setIsLoading(false)
    }

    fetchData()
  }, [statusParam])

  useEffect(() => {
    // filter by site
    let filteredData: InPatientDetailsType[] = data.filter(
      (item: InPatientDetailsType) => item.site === SITE[selectedSite],
    )

    // filter by admission status
    if (selectedStatus !== PATIENT_STATUS_VALUE.ALL) {
      filteredData = filteredData.filter(
        (item: InPatientDetailsType) =>
          item.admission_status === selectedStatus,
      )
    }

    // filter using search string for name & room
    if (searchString.length > 0) {
      const transformSearchString: string = searchString.toLowerCase()
      filteredData = filteredData.filter(
        (item: InPatientDetailsType) =>
          `${item.last_name} ${item.first_name} ${item.middle_name}`
            .toLowerCase()
            .includes(transformSearchString) ||
          item.room_no.toLowerCase().includes(transformSearchString),
      )
    }

    setDisplayData([...filteredData])
  }, [selectedSite, selectedStatus, searchString])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  const groupedByFloor: Partial<Record<string, InPatientDetailsType[]>> =
    Object.groupBy(displayData, ({ floor_desc }) => floor_desc)

  const byFloorArray: GroupedByFloorType[] = []
  for (const [key, value] of Object.entries(groupedByFloor)) {
    byFloorArray.push({ floorDescription: key, data: value ? [...value] : [] })
  }

  const sortByFloor: GroupedByFloorType[] = ['asc', 'ascending'].includes(
    floorSortMode,
  )
    ? sortByAscendingFloors(byFloorArray, SITE[selectedSite])
    : sortByDescendingFloors(byFloorArray, SITE[selectedSite])

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.IN_PATIENTS}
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
          options={INPATIENT_STATUS_OPTIONS}
          statusMap={INPATIENT_STATUS_MAP}
          labelPrefix="Status"
        />
      </div>
      <div className="py-3.5">
        <SearchBar
          className="w-full"
          placeholder={SEARCH_PLACEHOLDER.NAME_OR_ROOM_NUMBER}
          onSearch={handleSearch}
        />
      </div>
      <div className="sort-patient-button-list-container">
        <SortPatientListButton
          label="Sort by Floor Assignment"
          value={floorSortMode}
          onChange={setFloorSortMode}
        />
      </div>
      <div className="flex flex-col gap-4">
        {sortByFloor.length > 0 ? (
          <>
            {sortByFloor.map((item: GroupedByFloorType) => (
              <InPatientFloorLayout
                key={item.floorDescription}
                floorDescription={item.floorDescription}
                data={item.data}
              />
            ))}
            <NothingFollows />
          </>
        ) : (
          <NoSearchResults />
        )}
      </div>
      <ErrorHandlingModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onConfirmClick={() => setIsModalOpen(false)}
        header="Sorry Dok."
        text="We cannot retrieve the list of your admitted patients at this time. Please try again."
      />
    </ContentContainer>
  )
}

export default InPatientListPage
