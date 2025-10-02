/*
 * Created Date: July 9th 2025, 6:09:44 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 19th 2025, 9:19:43 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import ProgressNotesHistoryCard from '@/components/ui/card/ProgressNotesHistoryCard'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { DOCTOR_SIDEBAR_OPTION, SEARCH_PLACEHOLDER } from '@/fixtures/doki'
import { getProgressNotesHistory } from '@/services/inpatientService'
import { BRANCH, SITE } from '@/utils/fixtures'
import { sortListByKey } from '@/utils/listHelper'

const ProgressNotesHistoryPage: React.FC = (): ReactNode => {
  const [data, setData] = useState<ProgressNotesHistoryData[]>([])
  const [displayData, setDisplayData] = useState<ProgressNotesHistoryData[]>([])
  const [selectedSite, setSelectedSite] = useState<string>(BRANCH.CEBU)
  const [searchString, setSearchString] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const sites: string[] = [BRANCH.CEBU, BRANCH.MANDAUE]

  useEffect(() => {
    const fetchData = async () => {
      const response: GetProgressNotesHistoryResponseType =
        await getProgressNotesHistory()
      const sortData: ProgressNotesHistoryData[] = sortListByKey(
        sortListByKey(
          sortListByKey(response.data, 'middle_name'),
          'first_name',
        ),
        'last_name',
      )
      setData([...sortData])
      setDisplayData(
        sortData.filter(
          (item: ProgressNotesHistoryData) => item.site === SITE[selectedSite],
        ),
      )

      setIsLoading(false)
    }

    fetchData()
  }, [])

  useEffect(() => {
    // filter by site
    let filteredData: ProgressNotesHistoryData[] = data.filter(
      (item: ProgressNotesHistoryData) => item.site === SITE[selectedSite],
    )

    // filter using search string for name & room
    if (searchString.length > 0) {
      const transformSearchString: string = searchString.toLowerCase()
      filteredData = filteredData.filter(
        (item: ProgressNotesHistoryData) =>
          `${item.last_name} ${item.first_name} ${item.middle_name}`
            .toLowerCase()
            .includes(transformSearchString) ||
          item.room_no.toLowerCase().includes(transformSearchString),
      )
    }

    setDisplayData([...filteredData])
  }, [selectedSite, searchString])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.PROGRESS_NOTES_HISTORY}
      hasTitleButton={false}
      className="content-container">
      <FilterSelection
        selectionOptions={sites}
        activeSelection={selectedSite}
        onSelect={setSelectedSite}
      />
      <div className="py-3.5">
        <SearchBar
          className="w-full"
          placeholder={SEARCH_PLACEHOLDER.NAME_OR_ROOM_NUMBER}
          onSearch={handleSearch}
        />
      </div>
      {displayData.length > 0 ? (
        <>
          <div className="floor-card-container">
            {displayData.map((item: ProgressNotesHistoryData) => (
              <ProgressNotesHistoryCard key={item.admission_no} {...item} />
            ))}
          </div>
          <NothingFollows />
        </>
      ) : (
        <NoSearchResults />
      )}
    </ContentContainer>
  )
}

export default ProgressNotesHistoryPage
