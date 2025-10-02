/*
 * Created Date: January 17th 2025, 2:39:45 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 15th 2025, 12:01:10 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import debounce from 'lodash.debounce'
import ContentContainer from '@/components/layouts/ContentContainer'
import ServicesList from '@/components/layouts/diagnostics-and-services/ServicesList'
import SearchBar from '@/components/ui/input/SearchBar'
import ListPagination from '@/components/ui/pagination/Pagination'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { getDepartmentServices } from '@/services/departmentService'
import {
  BRANCH_LIST,
  BRANCH_LIST_ID,
  DIRECTORY_LIST,
  PAGE_URL,
} from '@/utils/fixtures'

type SearchParamsDataType = {
  keyword: string
  currentPagination: PaginationRequestType
  siteIdForSearch?: string
}

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const LaboratoryServicesPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { departmentName, departmentId, service, site } = router.query

  const [serviceList, setServiceList] = useState<DepartmentService[]>([])
  const [selectedTab, setSelectedTab] = useState<string | undefined>(
    BRANCH_LIST[Number(site)],
  )
  const [siteId, setSiteId] = useState<string | undefined>(site as string)
  const [searchKey, setSearchKey] = useState<string>(service as string)
  const [isSearching, setIsSearching] = useState<boolean>(false)

  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)
  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const [currentPage, setCurrentPage] = useState<number>(
    defaultPaginationRequest.pageNumber,
  )

  const fetchData = async ({
    keyword,
    currentPagination,
    siteIdForSearch,
  }: SearchParamsDataType) => {
    const filters: FilterDetailsType[] = [
      {
        fieldName: 'Description',
        operator: 'contains',
        value: keyword || '',
      },
    ]

    const payload = {
      filters,
      pagination: currentPagination,
    }

    setIsSearching(true)
    const {
      data,
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    }: GetDepartmentServicesResponseType = await getDepartmentServices({
      departmentId: departmentId === 'all' ? '' : departmentId,
      payload,
      siteId: siteIdForSearch,
    })

    setIsSearching(false)
    setServiceList([...data])
    setPagination({
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    })
  }

  const handleRequest = useCallback(
    debounce((keyword, currentPagination, siteIdForSearch) => {
      fetchData({
        keyword,
        currentPagination,
        siteIdForSearch,
      })
    }, 500),
    [],
  )

  useEffect(() => {
    fetchData({
      keyword: service as string,
      currentPagination: defaultPaginationRequest,
      siteIdForSearch: site as string,
    })
  }, [service, site])

  useEffect(() => {
    const siteIndex: number = BRANCH_LIST.indexOf(selectedTab || '')
    setSiteId(siteIndex > 0 ? siteIndex.toString() : undefined)
  }, [selectedTab])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  useEffect(() => {
    fetchData({
      keyword: service as string,
      currentPagination: defaultPaginationRequest,
      siteIdForSearch: siteId,
    })
  }, [siteId])

  const handleSearch = useCallback(
    (value: string) => {
      setSearchKey(value)
      handleRequest(value, defaultPaginationRequest, siteId)
    },
    [siteId],
  )

  const handleTabs = useCallback(
    (value: string) => {
      setSelectedTab(value)

      if (searchKey?.length > 3) {
        handleRequest(
          searchKey,
          defaultPaginationRequest,
          BRANCH_LIST_ID[value],
        )
      }
    },
    [searchKey],
  )

  const handlePagination = useCallback(
    (value: number) => {
      const newPagination = { ...paginationRequest, pageNumber: value }
      setCurrentPage(value)
      handleRequest(searchKey, newPagination, siteId)
    },
    [paginationRequest, searchKey, siteId],
  )

  const onClickLaboratoryCard = (service: DepartmentService) => {
    const basePath = router.pathname.substring(
      0,
      router.pathname.lastIndexOf('['),
    )

    router.push({
      pathname: `${basePath}/details/${service.id}`,
      query: { siteId: service.hisSiteCode },
    })
  }

  return (
    <ContentContainer
      title={DIRECTORY_LIST.DIAGNOSTICS}
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3"
      onBack={() => router.push(PAGE_URL.DIAGNOSTICS)}>
      <h5 className="h5-bold">{departmentName}</h5>
      <SearchBar
        className="w-full"
        placeholder="Search for diagnostics and services"
        defaultValue={searchKey}
        onSearch={handleSearch}
        isSearching={isSearching}
      />
      <FilterSelection
        selectionOptions={BRANCH_LIST}
        activeSelection={selectedTab || ''}
        onSelect={handleTabs}
      />
      {serviceList.length ? (
        <ServicesList onClick={onClickLaboratoryCard} services={serviceList} />
      ) : (
        <NoSearchResults />
      )}
      {pagination && pagination.totalPages > 1 && (
        <ListPagination {...pagination} setCurrentPage={handlePagination} />
      )}
    </ContentContainer>
  )
}

export default LaboratoryServicesPage
