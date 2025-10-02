/*
 * Created Date: January 16th 2025, 6:34:03 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 3rd 2025, 5:18:10 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import debounce from 'lodash.debounce'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticsAndServicesList from '@/components/layouts/services/DiagnosticsAndServicesList'
import SearchBar from '@/components/ui/input/SearchBar'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { getDepartments } from '@/services/departmentService'
import {
  BRANCH,
  BRANCH_LIST_ID,
  DIRECTORY_LIST,
  HOME_BRANCH_LIST,
  PAGE_URL,
} from '@/utils/fixtures'

const DiagnosticsAndServices: React.FC = (): ReactNode => {
  const [selectedTab, setSelectedTab] = useState<string>(BRANCH.ALL)
  const [departments, setDepartments] = useState<
    GroupedDepartmentDetailsType[]
  >([])
  const [filteredDepartments, setFilteredDepartments] = useState<
    GroupedDepartmentDetailsType[]
  >([])
  const [siteId, setSiteId] = useState<string | undefined>(undefined)
  const [isSearching, setIsSearching] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')

  const router = useRouter()

  // Fetch departments on first load or when siteId changes
  useEffect(() => {
    const fetchData = async () => {
      setIsSearching(true)
      const data: GetDepartmentsResponseType = await getDepartments({ siteId })
      setDepartments(data.departments)
      setIsSearching(false)
    }
    fetchData()
  }, [siteId])

  // Get site ID when the selected tab changes
  useEffect(() => {
    const siteIndex: number = HOME_BRANCH_LIST.indexOf(selectedTab)
    setSiteId(siteIndex > 0 ? siteIndex.toString() : undefined)
  }, [selectedTab])

  // Filter departments based on siteId
  useEffect(() => {
    const filtered = siteId
      ? departments.filter(
          item => Number(siteId) && item.siteId.includes(Number(siteId)),
        )
      : departments
    setFilteredDepartments(filtered)
  }, [departments, siteId])

  // Debounce search input
  useEffect(() => {
    const debounceSearchInput = debounce((value: string) => {
      router.push({
        pathname: `${router.asPath}/viewResult`,
        query: {
          departmentName: 'All Department',
          service: value,
          site: siteId ?? BRANCH_LIST_ID[BRANCH.ALL],
        },
      })
    }, 500)

    if (searchQuery && searchQuery.length >= 3) debounceSearchInput(searchQuery)

    return () => debounceSearchInput.cancel()
  }, [searchQuery, router, siteId])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
  }

  const servicesList: ICardListItem[] = filteredDepartments.map(department => ({
    id: department.departmentId,
    title: department.description,
    keywords: department.description,
    departmentId: department.departmentId,
    iconUrl: department.iconUrl,
  }))

  return (
    <ContentContainer
      title={DIRECTORY_LIST.DIAGNOSTICS}
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3"
      onBack={() => router.push(PAGE_URL.HOME)}>
      <SearchBar
        className="w-full"
        placeholder="Search for diagnostics and services"
        onSearch={handleSearch}
        isSearching={isSearching}
      />
      <FilterSelection
        selectionOptions={HOME_BRANCH_LIST}
        activeSelection={selectedTab}
        onSelect={setSelectedTab}
      />
      {servicesList.length ? (
        <DiagnosticsAndServicesList
          keyPrefix="diagnostics-and-services"
          listItems={servicesList}
          site={siteId ?? BRANCH_LIST_ID[BRANCH.ALL]}
        />
      ) : (
        <NoSearchResults />
      )}
    </ContentContainer>
  )
}

export default DiagnosticsAndServices
