/*
 * Created Date: July 10th 2025, 10:03:44 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 2:57:09 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { isWithinInterval, parseISO } from 'date-fns'
import ContentContainer from '@/components/layouts/ContentContainer'
import FinalDxMedCertPatientsLayout from '@/components/layouts/final-dx-med-cert/FinalDxMedCertPatientsLayout'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import PatientDischargeDatesDropdown from '@/components/ui/dropdown/PatientDischargeDatesDropdown'
import SearchBar from '@/components/ui/input/SearchBar'
import SkeletonDokiPatientLayout from '@/components/ui/loader/SkeletonDokiPatientLayout'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import {
  DischargeDateFilterType,
  DOCTOR_SIDEBAR_OPTION,
  FINAL_DX_MED_CERT_DISCHARGE_DATE_OPTIONS,
  getStatusFromCode,
  PATIENT_DISCHARGE_DATES_MAP,
  PATIENT_DISCHARGE_DATES_VALUE,
  SEARCH_PLACEHOLDER,
  STATUS_LABELS,
} from '@/fixtures/doki'
import { getFinalDxMedCertList } from '@/services/finalDxMedCertService'
import { getDateRange } from '@/utils/datetimeHelper'

const FinalDxMedCertPage: React.FC = (): ReactNode => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const statuses: (typeof STATUS_LABELS)[keyof typeof STATUS_LABELS][] = [
    STATUS_LABELS.FA,
    STATUS_LABELS.FR,
    STATUS_LABELS.DA,
  ]
  const [selectedStatus, setSelectedStatus] = useState<string>(STATUS_LABELS.FA)
  const [data, setData] = useState<FinalDxMedCertPatientType[]>([])
  const [filteredData, setFilterData] = useState<FinalDxMedCertPatientType[]>(
    [],
  )
  const [searchString, setSearchString] = useState<string>('')
  const [selectedPastDischargeDays, setSelectedPastDischargeDays] =
    useState<DischargeDateFilterType>(PATIENT_DISCHARGE_DATES_VALUE.ALL)

  const fetchData = async () => {
    const response: GetFinalDxMedCertListResponseType =
      await getFinalDxMedCertList()
    setData(response.data)
    setFilterData(response.data)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    // filter by status
    let filteredResult = data.filter(
      item => getStatusFromCode(item.approval_status) === selectedStatus,
    )

    //filter by past date
    if (selectedPastDischargeDays !== PATIENT_DISCHARGE_DATES_VALUE.ALL) {
      const days = Number(selectedPastDischargeDays)

      if (!isNaN(days)) {
        const { startDate, endDate } = getDateRange(days)

        filteredResult = filteredResult.filter(item => {
          const dischargeDate = parseISO(item.discharge_order_date)
          return isWithinInterval(dischargeDate, {
            start: startDate,
            end: endDate,
          })
        })
      }
    }

    // filter using search string for name & room
    if (searchString.length > 0) {
      const transformSearchString: string = searchString
      filteredResult = filteredResult.filter(
        (item: FinalDxMedCertPatientType) =>
          `${item.patient_name}`
            .toLowerCase()
            .includes(transformSearchString) ||
          item.room_no.toLowerCase().includes(transformSearchString),
      )
    }

    setFilterData(
      [...filteredResult].sort((a, b) => {
        const dateA = new Date(a.admission_date)
        const dateB = new Date(b.admission_date)

        return dateB.getTime() - dateA.getTime()
      }),
    )
  }, [selectedStatus, searchString, selectedPastDischargeDays, data])

  const handleSearch = (value: string) => {
    setSearchString(value)
  }

  const selectionOptions = (
    selectedStatus === STATUS_LABELS.FA
      ? statuses.map(label => ({
          label,
          ...(label === STATUS_LABELS.FA ? { count: filteredData.length } : {}),
        }))
      : statuses
  ) as string[] | WithCountOptionType[]

  if (isLoading) {
    return <SkeletonDokiPatientLayout />
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.FINAL_DX_MED_CERT}
      hasTitleButton={false}
      className="content-container">
      <div className="final-dx-med-cert-list-filter-container">
        <FilterSelection
          selectionOptions={selectionOptions}
          activeSelection={selectedStatus}
          onSelect={setSelectedStatus}
        />
      </div>
      <div className="py-3.5">
        <SearchBar
          className="w-full"
          placeholder={SEARCH_PLACEHOLDER.NAME_OR_ROOM_NUMBER}
          onSearch={handleSearch}
        />
      </div>
      <div className="py-3.5">
        <PatientDischargeDatesDropdown
          selectedDay={selectedPastDischargeDays}
          selectDay={setSelectedPastDischargeDays}
          options={FINAL_DX_MED_CERT_DISCHARGE_DATE_OPTIONS}
          statusMap={PATIENT_DISCHARGE_DATES_MAP}
        />
      </div>
      <div className="flex flex-col gap-4">
        {filteredData.length > 0 ? (
          <>
            <FinalDxMedCertPatientsLayout
              data={filteredData}
              onSignedAndApproved={fetchData}
            />

            <NothingFollows />
          </>
        ) : (
          <NoSearchResults />
        )}
      </div>
    </ContentContainer>
  )
}

export default FinalDxMedCertPage
