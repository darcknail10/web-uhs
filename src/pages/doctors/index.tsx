/*
 * Created Date: January 16th 2025, 9:44:38 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 27th 2025, 10:33:57 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useState } from 'react'
import { debounce } from 'lodash'
import ContentContainer from '@/components/layouts/ContentContainer'
import DoctorsList from '@/components/layouts/doctors/DoctorsList'
import FilterButton from '@/components/ui/button/FilterButton'
import SearchBar from '@/components/ui/input/SearchBar'
import SearchFilterModal from '@/components/ui/modal/SearchFilterModal'
import ListPagination from '@/components/ui/pagination/Pagination'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import { getDoctorsDirectory } from '@/services/doctorService'
import { ALL_DEFAULT_VALUES, DIRECTORY_LIST } from '@/utils/fixtures'

// set default values
const doctorsFieldName = 'DoctorsName'
const defaultPageSize: number = 20
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const getSiteFilter = (siteValue: string): string => {
  if (['cebu', 'medical mall'].includes(siteValue)) {
    return 'C'
  }

  if (siteValue === 'mandaue') {
    return 'M'
  }

  return '0'
}

type ViewLIstTabDataType = { fieldName: string; value: string | string[] }[]

const DoctorsPage: React.FC = (): ReactNode => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const [doctors, setDoctors] = useState<IDoctorListCardProps[]>([])
  const [filters, setFilters] = useState<DoctorFilterType[]>([])
  const [viewListTabs, setViewListTabs] = useState<ViewLIstTabDataType>([])
  const [searchFilter, setSearchFilter] = useState<SearchFilterType>({
    departmentName: '',
    selectedAvailability: [],
    selectedSite: '',
  })
  const [detailsFilter, setDetailsFilter] = useState<DoctorFilterType[]>([])
  const [nameSearchFilter, setNameSearchFilter] = useState<
    DoctorFilterType | undefined
  >(undefined)
  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)

  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const [currentPage, setCurrentPage] = useState<number>(
    defaultPaginationRequest.pageNumber,
  )

  const debounceFetchData = useCallback(
    debounce(
      async (
        currentFilter: DoctorFilterType[],
        currentPagination: PaginationRequestType,
      ) => {
        const searchKey = currentFilter.find(
          item => item.fieldName === doctorsFieldName,
        )
        const {
          data,
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        }: GetDoctorsDirectoryResponseType = await getDoctorsDirectory({
          filters: currentFilter,
          pagination: searchKey?.value
            ? defaultPaginationRequest
            : currentPagination,
        })

        setDoctors(
          data?.map((item: GetDoctorsDirectoryDetailsType) => ({
            doctorCode: item.doctorCode,
            name: item.doctorsName,
            departmentName: item.specialization,
          })),
        )
        setPagination({
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        })
      },
      500,
    ),
    [],
  )

  useEffect(() => {
    debounceFetchData(filters, paginationRequest)
  }, [filters, paginationRequest])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  useEffect(() => {
    const filterList: DoctorFilterType[] = [...detailsFilter]

    if (nameSearchFilter) {
      filterList.push({ ...nameSearchFilter })
    }

    setFilters([...filterList])
  }, [nameSearchFilter, detailsFilter])

  useEffect(() => {
    const newFilters: DoctorFilterType[] = []
    const newViewListTab: ViewLIstTabDataType = []
    const { departmentName, selectedSite, selectedAvailability } = searchFilter

    if (departmentName) {
      if (!ALL_DEFAULT_VALUES.includes(departmentName)) {
        newFilters.push({
          fieldName: 'SpecializationId',
          operator: 'contains',
          value: departmentName,
        })
      }

      newViewListTab.push({
        fieldName: 'Specialization',
        value: departmentName,
      })
    }

    if (selectedSite) {
      if (!ALL_DEFAULT_VALUES.includes(selectedSite)) {
        newFilters.push({
          fieldName: 'Site',
          operator: 'eq',
          value: getSiteFilter(selectedSite),
        })
      }

      newViewListTab.push({
        fieldName: 'Site',
        value: ALL_DEFAULT_VALUES.includes(selectedSite)
          ? ALL_DEFAULT_VALUES[0]
          : selectedSite,
      })
    }

    if (
      selectedAvailability?.length &&
      !selectedAvailability.includes(ALL_DEFAULT_VALUES[0])
    ) {
      newFilters.push({
        fieldName: 'Availability',
        operator: 'contains',
        value: selectedAvailability,
      })

      newViewListTab.push({
        fieldName: 'Availability',
        value: selectedAvailability.join(' '),
      })
    } else if (selectedAvailability?.length) {
      newViewListTab.push({
        fieldName: 'Availability',
        value: 'All',
      })
    }

    setDetailsFilter([...newFilters])
    setViewListTabs([...newViewListTab])
  }, [searchFilter, searchValue])

  useEffect(() => {
    setNameSearchFilter({
      fieldName: doctorsFieldName,
      operator: 'contains',
      value: searchValue,
    })
  }, [searchValue])

  const handleSearch = (value: string) => {
    setSearchValue(value)
  }

  return (
    <>
      <ContentContainer
        title={DIRECTORY_LIST.DOCTORS}
        hasTitleButton={false}
        className="content-container"
        contentClassName="px-6 pt-4 pb-9 gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex flex-row flex-wrap items-center w-full">
            <SearchBar
              containerClassName="flex-1 w-full"
              placeholder="Search for doctors"
              onSearch={handleSearch}
            />
            <FilterButton
              onClick={() => setIsModalOpen(true)}
              hasFilters={filters?.length > 0}
            />
          </div>
          <div className="flex flex-row">
            {viewListTabs.map(item => (
              <div
                key={item.fieldName}
                className="custom-toggle-item !bg-primary-50 !text-primary mr-2">
                <span className="pr-2">{item.fieldName}:</span>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
        {doctors?.length > 0 ? (
          <DoctorsList doctors={doctors} />
        ) : (
          <NoSearchResults />
        )}
        {pagination && pagination.totalPages > 1 && (
          <ListPagination {...pagination} setCurrentPage={setCurrentPage} />
        )}
      </ContentContainer>
      <SearchFilterModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        filters={searchFilter}
        setFilters={setSearchFilter}
      />
    </>
  )
}

export default DoctorsPage
