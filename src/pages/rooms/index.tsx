/*
 * Created Date: January 17th 2025, 9:57:37 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 24th 2025, 2:06:26 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC, useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import debounce from 'lodash.debounce'
import ContentContainer from '@/components/layouts/ContentContainer'
import SearchRoomList from '@/components/layouts/rooms/SearchRoomsList'
import SortByPriceButton from '@/components/ui/button/SortByPriceButton'
import SearchBar from '@/components/ui/input/SearchBar'
import ListPagination from '@/components/ui/pagination/Pagination'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import RoomBanner from '@/public/images/rooms/room-banner.png'
import { getRooms } from '@/services/roomsService'
import { BRANCH, BRANCH_WITH_ROOMS, DIRECTORY_LIST } from '@/utils/fixtures'

type MainFetchDataType = {
  searchValueParams?: string
  selectedTabParams: string
  priceSortParams: SortingModeType
  paginationRequestParams: PaginationRequestType
}

// set default values
const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const RoomsPage: FC = () => {
  const router: NextRouter = useRouter()
  const [priceSort, setPriceSort] = useState<SortingModeType>('desc')
  const [searchValue, setSearchValue] = useState<string>('')
  const site: string = router?.query?.site
    ? (router.query.site as string)
    : BRANCH.ALL
  const [selectedTab, setSelectedTab] = useState<string>(site)
  const [rooms, setRooms] = useState<RoomType[]>([])
  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)
  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const tabs = BRANCH_WITH_ROOMS.filter(
    branch => branch !== BRANCH.MEDICAL_MALL,
  )

  const fetchData = async ({
    searchValueParams = '',
    selectedTabParams,
    priceSortParams,
    paginationRequestParams,
  }: MainFetchDataType) => {
    const siteId: number = tabs.indexOf(selectedTabParams)
    const tabsQuery: FilterDetailsType = {
      fieldName: 'siteId',
      operator: 'eq',
      value: siteId,
    }
    const searchQuery: FilterDetailsType = {
      fieldName: 'description',
      operator: 'contains',
      value: searchValueParams,
    }
    const priceSortQuery = {
      fieldName: 'price',
      direction: priceSortParams ? priceSortParams : 'desc',
    }

    const currentFilter = siteId < 1 ? [searchQuery] : [tabsQuery, searchQuery]

    const {
      data,
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    }: GetRoomsResponseType = await getRooms({
      filters: currentFilter,
      sortings: [priceSortQuery],
      pagination: paginationRequestParams,
    })

    setRooms(
      data?.map((item: GetRoomsDetailsType) => ({
        id: item.roomId,
        roomType: item.description,
        pricePerNight: item.price,
        roomPicture: item.roomPicture,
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
  }

  const debounceSearch = useCallback(
    debounce(debouncesearchValue => setSearchValue(debouncesearchValue), 1000),
    [],
  )

  useEffect(() => {
    if (!router.isReady) return

    const siteParam = router.query.site as string
    if (siteParam && tabs.includes(siteParam)) {
      setSelectedTab(siteParam)
    } else {
      setSelectedTab(BRANCH.ALL)
    }
  }, [router.isReady, router.query.site])

  useEffect(() => {
    fetchData({
      searchValueParams: searchValue,
      priceSortParams: priceSort,
      selectedTabParams: selectedTab,
      paginationRequestParams: defaultPaginationRequest,
    })
  }, [selectedTab, priceSort, searchValue])

  const handleSearch = (value: string) => {
    debounceSearch(value)
  }

  const handleOnClickPagination = useCallback(
    (currentPage: number) => {
      const myCurrentPagination = {
        ...paginationRequest,
        pageNumber: currentPage,
      }
      fetchData({
        searchValueParams: searchValue,
        priceSortParams: priceSort,
        selectedTabParams: selectedTab,
        paginationRequestParams: myCurrentPagination,
      })

      setPaginationRequest(myCurrentPagination)
    },
    [searchValue, priceSort, selectedTab, paginationRequest],
  )

  return (
    <ContentContainer
      title={DIRECTORY_LIST.ROOMS}
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3">
      {!searchValue || searchValue.length < 3 ? (
        <Image src={RoomBanner} alt={DIRECTORY_LIST.ROOMS} />
      ) : null}
      <SearchBar
        className="w-full"
        placeholder="Search for rooms"
        onSearch={handleSearch}
      />
      <div className="flex flex-row justify-between items-center">
        <FilterSelection
          selectionOptions={tabs}
          activeSelection={selectedTab}
          onSelect={setSelectedTab}
        />
        <SortByPriceButton value={priceSort} onChange={setPriceSort} />
      </div>
      {rooms.length ? <SearchRoomList data={rooms} /> : <NoSearchResults />}
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-6">
          <ListPagination
            {...pagination}
            setCurrentPage={handleOnClickPagination}
          />
        </div>
      )}
    </ContentContainer>
  )
}

export default RoomsPage
