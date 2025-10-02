/*
 * Created Date: January 16th 2025, 6:34:03 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 5th 2025, 9:17:01 pm
 * Modified By: <Josh R> (jramos@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import debounce from 'lodash.debounce'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticsAndServicesList from '@/components/layouts/services/DiagnosticsAndServicesList'
import AutoComplete from '@/components/ui/input/Autocomplete'
import FormInput from '@/components/ui/input/FormInput'
import SearchBar from '@/components/ui/input/SearchBar'
import NoDataAvailable from '@/components/ui/placeholder/DataTableEmptyState'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import useFetchDiagnosticMyBag from '@/lib/fetchDiagnosticMyBag'
import { getDiagnosticDepartments } from '@/services/diagnosticService'
import { getDoctorsDirectory } from '@/services/doctorService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import { useUnderSelfServiceStore } from '@/state/useUnderSelfServiceStore'
import {
  BRANCH,
  BRANCH_LIST_CODES,
  DEPARTMENT_PARAMS,
  DIAGNOSTICS_AND_PROCEDURES,
  PAGE_URL,
} from '@/utils/fixtures'
import { DEFAULT_WALKIN_DOCTORS_SELECTION } from '@/utils/mapper'

const defaultPaginationParams = {
  pageNumber: 1,
  pageSize: 10,
}

const OutpatientDiagnosticsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const {
    setDynamicSeachParams,
    setDoctorsForSelection,
    dynamicSearchParams,
    doctorsSelection,
  } = useDiagnosticStore()
  const { service } = router.query
  const title: string = DIAGNOSTICS_AND_PROCEDURES[service as ServiceKeys] || ''
  const [selectedTab, setSelectedTab] = useState<string>(BRANCH.ALL)
  const [selectedTabId, setSelectedTabId] = useState<number | string>(0)
  const [serviceList, setServiceList] =
    useState<ResponseDiagnosticDepartmentsDataType>({
      departments: [],
      sites: [],
    })
  const [sites, setSites] = useState<string[]>([])
  const [isPageLoading, setIsPageLoading] = useState(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const { resetDxBag } = useDxBagStore()
  const [isWalkInSelected, setIsWalkInSelected] = useState<boolean>(false)

  const {
    selectedRequestingDoctor,
    setSelectedRequestingDoctor,
    removeSelectedRequestingDoctor,
    inputWalkInDoctor,
    setInputWalkInDoctor,
    removeInputWalkInDoctor,
  } = useUnderSelfServiceStore()

  const { value: selectedDrId, label: selectedDrName } =
    selectedRequestingDoctor
  const { fetchDiagnosticMyBag } = useFetchDiagnosticMyBag()

  useEffect(() => {
    const fetchDepartments = async () => {
      setIsPageLoading(true)
      const params: RequestDiagnosticDepartmentsDataType = {
        pxiTypeid: DEPARTMENT_PARAMS.PXI_TYPE_ID.DIAGNOSTICS,
        isPxiOnline: DEPARTMENT_PARAMS.PXI_ONLINE.ONLINE,
      }

      const response = await getDiagnosticDepartments(params)

      setServiceList(response)
      setSites(response.sites.map(item => item.siteName))

      const { data }: GetDoctorsDirectoryResponseType =
        await getDoctorsDirectory({
          pagination: {
            pageNumber: 1,
            pageSize: 1000,
          },
        })

      const doctorsList = data?.map(
        (doctor: GetDoctorsDirectoryDetailsType) => ({
          value: doctor.doctorCode,
          label: doctor.doctorsName,
        }),
      )

      setDoctorsForSelection([DEFAULT_WALKIN_DOCTORS_SELECTION, ...doctorsList])
      setIsPageLoading(false)
    }
    fetchDepartments()
    resetDxBag()
  }, [])

  useEffect(() => {
    if (searchValue.length >= 3) {
      onFilterDiagnostics({ search: searchValue })
    }
  }, [searchValue])
  const debounceSearch = useCallback(
    debounce(debouncesearchValue => setSearchValue(debouncesearchValue), 1000),
    [],
  )
  const handleSearch = (value: string) => {
    debounceSearch(value)
  }
  // Filter services based on selected branch and search value
  const filteredServicesList = useMemo(() => {
    return serviceList?.departments
      ?.filter((service: DiagnosticDepartmentsDataType) => {
        const selectedTabId = serviceList.sites.find(
          item => item.siteName === selectedTab,
        )?.siteId

        if (!selectedTabId) {
          return true
        }

        return service.siteIds.includes(selectedTabId)
      })
      .sort((a, b) => {
        if (a.description < b.description) {
          return -1
        }
        if (a.description > b.description) {
          return 1
        }
        return 0
      })
  }, [selectedTab, serviceList])
  const onFilter = ({
    requestingDoctorId,
    requestingDoctorName,
    siteId,
    departmentId,
    departmentName,
    search,
    pxiTypeId,
    pageSize,
  }: DynamicSearchDataType) => {
    setDynamicSeachParams({
      requestingDoctorId,
      requestingDoctorName,
      siteId,
      departmentId,
      departmentName,
      search,
      pxiTypeId,
      pageNumber: 1,
      pageSize,
    })
  }
  const onFilterDiagnostics = useCallback(
    (diagnosticItem: ICardListItem & { title?: string; search?: string }) => {
      onFilter({
        requestingDoctorId: dynamicSearchParams.requestingDoctorId,
        requestingDoctorName: dynamicSearchParams.requestingDoctorName,
        siteId: dynamicSearchParams.siteId,
        departmentId: diagnosticItem.departmentId,
        departmentName: diagnosticItem.description,
        search: diagnosticItem.search ?? '',
        pageNumber: defaultPaginationParams.pageNumber,
        pageSize: defaultPaginationParams.pageSize,
      })

      router.push(
        `${PAGE_URL.OUTPATIENT_DIAGNOSTICS}/${diagnosticItem.departmentId}`,
      )
    },
    [selectedTabId, dynamicSearchParams],
  )
  /* Trigger when user select a site */
  const onSiteFilterSelect = async (selected: string) => {
    const selectedTabId = serviceList.sites.find(
      item => item.siteName === selected,
    )?.siteId

    const siteId = Number(selectedTabId ?? 0)
    setSelectedTab(selected)
    setSelectedTabId(siteId)

    /* store the id of new selected site */
    setDynamicSeachParams({
      ...dynamicSearchParams,
      siteId: siteId,
    })

    const siteCode: string = BRANCH_LIST_CODES[siteId]
    await fetchDiagnosticMyBag(siteCode)
  }
  /* reset requesting doctors when user selected 'All' site 
     reset selected requesting doctors */
  useEffect(() => {
    if (selectedTab === BRANCH.ALL) {
      resetDxBag()
    }
  }, [selectedTab])

  useEffect(() => {
    const isWalkIn: boolean =
      selectedDrId === DEFAULT_WALKIN_DOCTORS_SELECTION.value

    setIsWalkInSelected(isWalkIn)

    if (isWalkIn) return

    setDynamicSeachParams({
      ...dynamicSearchParams,
      requestingDoctorId: selectedDrId ?? '',
      requestingDoctorName: selectedDrName ?? '',
    })
  }, [selectedRequestingDoctor])

  const handleInputWalkInDoctor = () => {
    setDynamicSeachParams({
      ...dynamicSearchParams,
      requestingDoctorId: selectedDrId ?? '',
      requestingDoctorName: inputWalkInDoctor ?? '',
    })
  }

  return (
    <ContentContainer
      title={title}
      hasTitleButton={false}
      className="content-container"
      onBack={() => {
        router.push(PAGE_URL.DIAGNOSTICS_AND_PROCEDURES)
        removeSelectedRequestingDoctor()
        removeInputWalkInDoctor()
      }}
      contentClassName="px-6 pt-4 pb-9 gap-3">
      <div className="flex flex-col gap-1">
        <div className="h6-regular text-grey-500">
          {isWalkInSelected
            ? `Access Outpatient Diagnostics, Ambulatory Services, or Drive-thru Services.`
            : `Pick the healthcare service you’re looking for`}
        </div>
        <div className="grid grid-cols-2 gap-4 w-full my-2">
          <div className="col-span-1">
            <AutoComplete
              label="Requesting Doctors"
              required
              options={doctorsSelection || []}
              hideLeftIcon
              placeholder="Search for doctor"
              emptyMessage="Oops! No results found. Try adjusting your search or exploring other options."
              defaultValue={selectedRequestingDoctor}
              setValue={inputValue => {
                setSelectedRequestingDoctor(inputValue)
              }}
              onDropdown={(reference, onValueChange) => {
                if (reference) {
                  reference.current?.focus()
                  onValueChange('')
                }
              }}
              showError={false}
              error="Please enter the name of doctor"
            />
          </div>
          <div className="col-span-1">
            {isWalkInSelected ? (
              <FormInput
                className="py-[21px] pt-[22px] -mt-[3px]"
                classNameInputContainer="pt-1"
                classNameMainContainer="-mt-[5px]"
                id="doctorName"
                label="Name of Doctor"
                placeholder="Type name of doctor"
                defaultValue={inputWalkInDoctor}
                onBlur={handleInputWalkInDoctor}
                onChange={value => setInputWalkInDoctor(value)}
                isFloatingLabel={false}
                maxLength={100}
                required
              />
            ) : null}
          </div>
        </div>
        <SearchBar
          className="w-full"
          placeholder="Search for diagnostics and services"
          onSearch={handleSearch}
          isSearching={isPageLoading}
        />
        {!isPageLoading && (
          <FilterSelection
            selectionOptions={sites}
            activeSelection={selectedTab}
            onSelect={selected => onSiteFilterSelect(selected)}
          />
        )}
      </div>
      {serviceList?.isServerError ? (
        <NoDataAvailable />
      ) : filteredServicesList.length && !isPageLoading ? (
        <DiagnosticsAndServicesList
          keyPrefix="outpatient-diagnostics"
          listItems={filteredServicesList}
          onClick={onFilterDiagnostics}
        />
      ) : (
        <NoSearchResults message="Oops! No results found. Try adjusting your search or exploring other options." />
      )}
    </ContentContainer>
  )
}

export default OutpatientDiagnosticsPage
