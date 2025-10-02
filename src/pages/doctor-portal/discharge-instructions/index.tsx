/*
 * Created Date: July 18th 2025, 2:38:15 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 19th 2025, 9:16:40 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import DischargeInstructionListItemCard from '@/components/ui/card/DischargeInstructionListItemCard'
import HistoricalDischargeInstructionListItemCard from '@/components/ui/card/HistoricalDischargeInstructionListItemCard'
import NoDataAvailable from '@/components/ui/custom/NoDataAvailable'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import {
  DISCHARGE_INSTRUCTIONS_STATUS,
  DISCHARGE_INSTRUCTIONS_STATUS_MAP,
  DISCHARGE_INSTRUCTIONS_STATUS_VALUE,
  SEARCH_PLACEHOLDER,
} from '@/fixtures/doki'
import { reduceFunctionForStatusCount } from '@/lib/dokiUtils'
import {
  getDischargeInstructionsList,
  getHistoricalDischargeInstructionsList,
} from '@/services/dischargeInstructionService'
import useAuthStore from '@/state/useAuthStore'
import { sortListByKey } from '@/utils/listHelper'

const DischargeInstructions: React.FC = (): ReactNode => {
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<DischargeInstructionsDataType[]>([])
  const [historicalData, setHistoricalData] = useState<
    HistoricalDischargeInstructionsDataType[]
  >([])
  const [displayData, setDisplayData] = useState<
    DischargeInstructionsDataType[]
  >([])
  const [historicalDisplayData, setHistoricalDisplayData] = useState<
    HistoricalDischargeInstructionsDataType[]
  >([])

  const [forApprovalCount, setForApprovalCount] = useState<number>(0)
  const [selectedStatus, setSelectedStatus] = useState<string>(
    DISCHARGE_INSTRUCTIONS_STATUS.PENDING,
  )
  const [searchString, setSearchString] = useState<string>('')

  const fetchData = async () => {
    setIsLoading(true)

    try {
      // Fetch both approved, pending and historical data in parallel
      const [currentResponse, historicalResponse] = await Promise.all([
        getDischargeInstructionsList(user?.doctorCode ?? ''),
        getHistoricalDischargeInstructionsList(user?.doctorCode ?? ''),
      ])

      // Sort and store approved, pending data
      const sortedData: DischargeInstructionsDataType[] = [
        ...sortListByKey(currentResponse.data, 'name'),
      ]
      setData([...sortedData])
      setDisplayData([...sortedData])
      setForApprovalCount(
        currentResponse.data
          .filter(
            (item: DischargeInstructionsDataType) =>
              item.ds_status ===
              DISCHARGE_INSTRUCTIONS_STATUS_VALUE.FOR_APPROVAL,
          )
          .reduce(reduceFunctionForStatusCount, 0),
      )

      // Sort and store historical data
      const sortedHistoryData = sortListByKey(
        historicalResponse.data,
        'last_name',
      )
      setHistoricalData(sortedHistoryData)
    } catch (error) {
      console.error('Fetch discharge instructions failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!user?.doctorCode) return
    fetchData()
  }, [user?.doctorCode])

  useEffect(() => {
    const handleStatusChange = () => {
      if (selectedStatus === DISCHARGE_INSTRUCTIONS_STATUS.HISTORY) {
        let filteredHistory = historicalData

        if (searchString.length > 0) {
          const transformSearchString = searchString.toLowerCase()
          filteredHistory = historicalData.filter(
            item =>
              item.first_name.toLowerCase().includes(transformSearchString) ||
              item.middle_name.toLowerCase().includes(transformSearchString) ||
              item.last_name.toLowerCase().includes(transformSearchString) ||
              item.patient_no.toLowerCase().includes(transformSearchString),
          )
        }

        setHistoricalDisplayData(filteredHistory)
      } else {
        let filteredData = data.filter(
          item =>
            item.ds_status ===
            DISCHARGE_INSTRUCTIONS_STATUS_MAP[selectedStatus],
        )

        if (searchString.length > 0) {
          const transformSearchString = searchString.toLowerCase()
          filteredData = filteredData.filter(
            item =>
              item.name.toLowerCase().includes(transformSearchString) ||
              item.room_no.toLowerCase().includes(transformSearchString),
          )
        }

        setDisplayData(filteredData)
      }
    }

    handleStatusChange()
  }, [selectedStatus, searchString, data, historicalData])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  const statusList: WithCountOptionType[] = [
    { label: DISCHARGE_INSTRUCTIONS_STATUS.PENDING, count: forApprovalCount },
    { label: DISCHARGE_INSTRUCTIONS_STATUS.APPROVED, count: 0 },
    { label: DISCHARGE_INSTRUCTIONS_STATUS.HISTORY, count: 0 },
  ]

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  return (
    <ContentContainer
      title="Search Discharge Instruction"
      hasTitleButton={false}
      className="content-container">
      <div className="discharge-instructions-list-filter-container">
        <FilterSelection
          selectionOptions={statusList}
          activeSelection={selectedStatus}
          onSelect={setSelectedStatus}
        />
      </div>
      <div className="py-3.5">
        <SearchBar
          className="w-full"
          placeholder={
            selectedStatus === DISCHARGE_INSTRUCTIONS_STATUS.HISTORY
              ? SEARCH_PLACEHOLDER.NAME_OR_PATIENT_NUMBER
              : SEARCH_PLACEHOLDER.NAME_OR_ROOM_NUMBER
          }
          onSearch={handleSearch}
        />
      </div>
      {selectedStatus === DISCHARGE_INSTRUCTIONS_STATUS.HISTORY ? (
        historicalDisplayData.length > 0 ? (
          <>
            <div className="floor-card-container">
              {historicalDisplayData.map(item => (
                <HistoricalDischargeInstructionListItemCard
                  key={item.patient_no}
                  {...item}
                />
              ))}
            </div>
            <NothingFollows />
          </>
        ) : searchString.length > 0 ? (
          <NoSearchResults />
        ) : (
          <NoDataAvailable />
        )
      ) : displayData.length > 0 ? (
        <>
          <div className="floor-card-container">
            {displayData.map(item => (
              <DischargeInstructionListItemCard
                onApprovedOrRevoked={async () => {
                  await fetchData()
                }}
                key={item.account_no}
                {...item}
              />
            ))}
          </div>
          <NothingFollows />
        </>
      ) : searchString.length > 0 ? (
        <NoSearchResults />
      ) : (
        <NoDataAvailable />
      )}
    </ContentContainer>
  )
}

export default DischargeInstructions
