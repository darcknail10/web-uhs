/*
 * Created Date: July 11th 2025, 3:18:11 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 19th 2025, 9:23:04 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import MedicalAbstractListItemCard from '@/components/ui/card/MedicalAbstractListItemCard'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import {
  DOCTOR_SIDEBAR_OPTION,
  MEDICAL_ABSTRACT_STATUS,
  MEDICAL_ABSTRACT_STATUS_MAP,
  MEDICAL_ABSTRACT_STATUS_VALUE,
  SEARCH_PLACEHOLDER,
} from '@/fixtures/doki'
import { reduceFunctionForStatusCount } from '@/lib/dokiUtils'
import { getMedicalAbstractList } from '@/services/dokiService'
import { sortListByKey } from '@/utils/listHelper'

const MedicalAbstractPage: React.FC = (): ReactNode => {
  const [data, setData] = useState<MedicalAbstractDataType[]>([])
  const [displayData, setDisplayData] = useState<MedicalAbstractDataType[]>([])
  const [forApprovalCount, setForApprovalCount] = useState<number>(0)
  const [approvedCount, setApprovedCount] = useState<number>(0)
  const [selectedStatus, setSelectedStatus] = useState<string>(
    MEDICAL_ABSTRACT_STATUS.FOR_APPROVAL,
  )
  const [searchString, setSearchString] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchData = async () => {
      const response = await getMedicalAbstractList()
      const sortedData: MedicalAbstractDataType[] = [
        ...sortListByKey(response.data, 'name'),
      ]

      const forApprovalList: MedicalAbstractDataType[] = sortedData.filter(
        (item: MedicalAbstractDataType) =>
          item.abstract_status === MEDICAL_ABSTRACT_STATUS_VALUE.FOR_APPROVAL,
      )

      setData([...sortedData])
      setDisplayData([...forApprovalList])
      setForApprovalCount(
        forApprovalList.reduce(reduceFunctionForStatusCount, 0),
      )
      setApprovedCount(
        response.data
          .filter(
            (item: MedicalAbstractDataType) =>
              item.abstract_status === MEDICAL_ABSTRACT_STATUS_VALUE.APPROVED,
          )
          .reduce(reduceFunctionForStatusCount, 0),
      )

      setIsLoading(false)
    }

    fetchData()
  }, [])

  useEffect(() => {
    // filter by status
    let filteredData: MedicalAbstractDataType[] = data.filter(
      (item: MedicalAbstractDataType) =>
        item.abstract_status === MEDICAL_ABSTRACT_STATUS_MAP[selectedStatus],
    )

    // filter using search string for name & room
    if (searchString.length > 0) {
      const transformSearchString: string = searchString.toLowerCase()
      filteredData = filteredData.filter(
        (item: MedicalAbstractDataType) =>
          item.name.toLowerCase().includes(transformSearchString) ||
          item.room_no.toLowerCase().includes(transformSearchString),
      )
    }

    setDisplayData([...filteredData])
  }, [selectedStatus, searchString])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  const statusList: WithCountOptionType[] = [
    { label: MEDICAL_ABSTRACT_STATUS.FOR_APPROVAL, count: forApprovalCount },
    { label: MEDICAL_ABSTRACT_STATUS.APPROVED, count: approvedCount },
  ]

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.MEDICAL_ABSTRACT}
      hasTitleButton={false}
      className="content-container">
      <FilterSelection
        selectionOptions={statusList}
        activeSelection={selectedStatus}
        onSelect={setSelectedStatus}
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
            {displayData.map((item: MedicalAbstractDataType) => (
              <MedicalAbstractListItemCard key={item.account_no} {...item} />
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

export default MedicalAbstractPage
