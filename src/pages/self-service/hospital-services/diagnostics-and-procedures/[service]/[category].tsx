/*
 * Created Date: January 17th 2025, 2:39:45 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: September 17th 2025, 2:49:54 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import debounce from 'lodash.debounce'
import ContentContainer from '@/components/layouts/ContentContainer'
import ServicesList from '@/components/layouts/diagnostics-and-services/ServicesList'
import AutoComplete from '@/components/ui/input/Autocomplete'
import FormInput from '@/components/ui/input/FormInput'
import SearchBar from '@/components/ui/input/SearchBar'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import GenericModal from '@/components/ui/modal/GenericModal'
import ListPagination from '@/components/ui/pagination/Pagination'
import NoDataAvailable from '@/components/ui/placeholder/DataTableEmptyState'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import useFetchDiagnosticMyBag from '@/lib/fetchDiagnosticMyBag'
import {
  getDiagnosticDepartmentServices,
  updateMyDiagnosticBag,
} from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import { useUnderSelfServiceStore } from '@/state/useUnderSelfServiceStore'
import {
  ALL_SITE_VALUE,
  BRANCH,
  BRANCH_CODES,
  BRANCH_LIST,
  BRANCH_LIST_CODES,
  BRANCH_LIST_ID,
  DIAGNOSTICS_AND_PROCEDURES,
  PAGE_URL,
  PROCEDURE_TYPE,
  siteOptions,
  SiteTypeId,
} from '@/utils/fixtures'
import {
  DEFAULT_WALKIN_DOCTORS_SELECTION,
  diagnosticDataMaperForServiceList,
} from '@/utils/mapper'

type DiagnosticsPaginationDataType = {
  hasNextPage: boolean
  hasPreviousPage: boolean
  pageNumber: number
  pageSize: number
  totalPages: number
  totalRecords: number
}

type FilterParamsDataType = {
  siteId: string
  departmentId: string
  search: string
  pageNumber: number
  pageSize: number
  pxiTypeId?: string
}

type DoctorModalDataType = {
  open: boolean
  type?: string
}

const defaultPaginationParams = {
  pageNumber: 1,
  pageSize: 10,
}
const CategoryServicesPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { service, department } = router.query
  const {
    setDynamicSeachParams,
    dynamicSearchParams,
    doctorsSelection,
    resetSearchDynamicParams,
    setSelectedService,
    selectedService,
  } = useDiagnosticStore()
  const { resetDxBag } = useDxBagStore()
  const title: string = DIAGNOSTICS_AND_PROCEDURES[service as ServiceKeys] || ''
  const [selectedTab, setSelectedTab] = useState<string>(
    BRANCH_LIST[dynamicSearchParams.siteId as number],
  )
  const [isLoading, setIsLoading] = useState(false)
  const [searchValue, setSearchValue] = useState<string>('')
  const [serviceList, setServiceList] = useState<DepartmentService[]>([])
  const [showGenericModal, setShowGenericModal] = useState(false)
  const [paginationData, setPaginationData] =
    useState<DiagnosticsPaginationDataType | null>(null)
  const [isQueryOk, setIsQueryOk] = useState<boolean>(false)
  const [showUpdateDoctorModal, setShowUpdateDoctorModal] =
    useState<DoctorModalDataType>({
      open: false,
      type: '',
    })

  const [isWalkInPatientSelected, setIsWalkInPatientSelected] =
    useState<boolean>(false)

  const {
    selectedRequestingDoctor,
    setSelectedRequestingDoctor,
    inputWalkInDoctor,
    setInputWalkInDoctor,
  } = useUnderSelfServiceStore()

  const { value: selectedDrId, label: selectedDrName } =
    selectedRequestingDoctor
  const { fetchDiagnosticMyBag } = useFetchDiagnosticMyBag()

  useEffect(() => {
    const fetchServices = async () => {
      const { siteId, departmentId, search, pageNumber, pageSize } =
        dynamicSearchParams

      setSelectedTab(BRANCH_LIST[Number(siteId)])
      setIsLoading(true)

      const response = await getDiagnosticDepartmentServices({
        siteId,
        departmentId,
        search,
        pageNumber,
        pageSize,
        pxiTypeId: '',
      })

      setIsLoading(false)
      setServiceList(diagnosticDataMaperForServiceList(response.data))
      setIsQueryOk(response?.isOK)
      setPaginationData({
        hasNextPage: response.hasNextPage,
        hasPreviousPage: response.hasPreviousPage,
        pageNumber: response.pageNumber,
        pageSize: response.pageSize,
        totalPages: response.totalPages,
        totalRecords: response.totalRecords,
      })
    }

    fetchServices()

    /* Find previously selected doctor based on stored value */
    const foundDoctor = doctorsSelection?.find(
      doctor => doctor.value === dynamicSearchParams.requestingDoctorId,
    )
    /* Populate Name of Doctor field if the previous selected doctor is "Walk-in Patient" */
    if (foundDoctor?.value === DEFAULT_WALKIN_DOCTORS_SELECTION.value) {
      setInputWalkInDoctor(dynamicSearchParams.requestingDoctorName)
    }
    /* Set default value of requesting doctor based on stored value */
    if (!selectedRequestingDoctor?.value) {
      setSelectedRequestingDoctor(foundDoctor ?? { label: '', value: '' })
    }
    /* Set default value of search based on stored value */
    setSearchValue(dynamicSearchParams.search ?? '')
  }, [])

  const onFilter = useCallback(
    async ({
      siteId,
      departmentId,
      search,
      pageNumber,
      pageSize,
    }: FilterParamsDataType) => {
      const response = await getDiagnosticDepartmentServices({
        siteId,
        departmentId,
        search,
        pageNumber,
        pageSize,
        pxiTypeId: '',
      })

      setIsLoading(false)
      setServiceList(diagnosticDataMaperForServiceList(response.data))
      setIsQueryOk(response?.isOK)
      setPaginationData({
        hasNextPage: response.hasNextPage,
        hasPreviousPage: response.hasPreviousPage,
        pageNumber: response.pageNumber,
        pageSize: response.pageSize,
        totalPages: response.totalPages,
        totalRecords: response.totalRecords,
      })
    },
    [],
  )

  const handleSearch = useCallback(
    (value: string) => {
      debounceSearch(value, dynamicSearchParams)
    },
    [dynamicSearchParams],
  )

  const debounceSearch = useCallback(
    debounce((searchText, dynamicParams) => {
      if (searchText.length < 3 && searchText.length !== 0) {
        return
      }
      setSearchValue(searchText)
      onFilter({
        siteId:
          Number(dynamicParams?.siteId) !== ALL_SITE_VALUE
            ? dynamicParams.siteId?.toString() || ''
            : '',
        departmentId: dynamicParams.departmentId?.toString() || '',
        search: searchText || '',
        pageNumber: defaultPaginationParams.pageNumber,
        pageSize: defaultPaginationParams.pageSize,
      })

      setDynamicSeachParams({
        ...dynamicParams,
        search: searchText,
      })
    }, 1000),
    [],
  )

  const handleTabChange = useCallback(
    async (value: string) => {
      onFilter({
        siteId:
          BRANCH_LIST_ID[value] !== ALL_SITE_VALUE
            ? BRANCH_LIST_ID[value]?.toString()
            : '',
        departmentId: dynamicSearchParams.departmentId?.toString() || '',
        search: dynamicSearchParams.search || '',
        pageNumber: defaultPaginationParams.pageNumber,
        pageSize: defaultPaginationParams.pageSize,
      })
      setSelectedTab(value)
      setDynamicSeachParams({
        ...dynamicSearchParams,
        siteId: BRANCH_LIST_ID[value] || 0,
      })

      const siteCode: Option | undefined = siteOptions.find(
        option => option.label === value,
      )
      await fetchDiagnosticMyBag(siteCode?.value ?? '')
    },
    [dynamicSearchParams],
  )

  const updateDiagnosticBag = async () => {
    const payload = {
      ...(selectedService?.isAppointment
        ? isWalkInPatientSelected
          ? {
              requestingDrName: inputWalkInDoctor,
              requestingDrCode: '',
            }
          : {
              requestingDrCode: selectedDrId,
              requestingDrName: selectedDrName,
            }
        : isWalkInPatientSelected
          ? {
              walkInDrName: inputWalkInDoctor,
              walkInDrCode: '',
            }
          : {
              walkInDrCode: selectedDrId,
              walkInDrName: selectedDrName,
            }),
    }

    const siteCode: string =
      dynamicSearchParams.siteId === SiteTypeId.ALL
        ? BRANCH_CODES.CEBU
        : (BRANCH_LIST_CODES[dynamicSearchParams.siteId as number] ?? '')

    const { success, data } = await updateMyDiagnosticBag({
      site: siteCode,
      payload,
    })

    if (success) {
      await fetchDiagnosticMyBag(siteCode)
    }

    return {
      success,
      data,
    }
  }
  const onClickLaboratoryCard = async (service: DepartmentService) => {
    if (isWalkInPatientSelected && !inputWalkInDoctor) {
      setShowGenericModal(true)
      return
    }

    if (!selectedDrId) {
      setShowGenericModal(true)
      return
    }
    setSelectedService(service)

    setDynamicSeachParams({
      ...dynamicSearchParams,
      siteId: service.siteId,
    })

    const siteCode: string = BRANCH_LIST_CODES[service.siteId]
    const myBag = await fetchDiagnosticMyBag(siteCode)

    const isAppointment: boolean = service.isAppointment ?? false

    const hasWalkInOrders =
      Array.isArray(myBag?.walkInOrders) && myBag.walkInOrders.length > 0
    const hasWithApptOrders =
      Array.isArray(myBag?.walkInOrders) && myBag.appointmentOrders.length > 0

    const isWalkIn: boolean =
      selectedRequestingDoctor?.label === DEFAULT_WALKIN_DOCTORS_SELECTION.label

    const getPreviousDoctor = (): string | null | undefined => {
      if (isAppointment) {
        if (isWalkIn) {
          return myBag?.requestingDrName
        }
        return myBag?.requestingDrCode
      }

      if (isWalkIn) {
        return myBag?.walkInDrName
      }
      return myBag?.walkInDrCode
    }

    const prevDoctor: string | null | undefined = getPreviousDoctor()

    const currentDoctor: string = isWalkIn
      ? inputWalkInDoctor
      : selectedRequestingDoctor.value

    const isDiffDoctor: boolean = (prevDoctor ?? '') !== (currentDoctor ?? '')

    if (isDiffDoctor && isAppointment && hasWithApptOrders) {
      setShowUpdateDoctorModal({
        open: true,
        type: PROCEDURE_TYPE.APPOINTMENT,
      })
      return
    }

    if (isDiffDoctor && !isAppointment && hasWalkInOrders) {
      setShowUpdateDoctorModal({
        open: true,
        type: PROCEDURE_TYPE.WALKIN,
      })
      return
    }

    router.push({
      pathname: `${PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_DETAILS}/${service.serviceId}`,
      query: { siteId: service.hisSiteCode },
    })
  }

  const handleOnYesDoctorChange = async () => {
    const { success } = await updateDiagnosticBag()
    if (success) {
      router.push({
        pathname: `${PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_DETAILS}/${selectedService?.serviceId}`,
        query: { siteId: selectedService?.hisSiteCode },
      })
    }
    setShowUpdateDoctorModal({ open: false })
  }

  useEffect(() => {
    if (selectedTab === BRANCH.ALL) {
      resetDxBag()
    }
  }, [selectedTab])

  useEffect(() => {
    const isWalkIn: boolean =
      selectedDrId === DEFAULT_WALKIN_DOCTORS_SELECTION.value
    setIsWalkInPatientSelected(isWalkIn)
    if (isWalkIn || selectedDrId === dynamicSearchParams.requestingDoctorId) {
      return
    }

    setDynamicSeachParams({
      ...dynamicSearchParams,
      requestingDoctorId: selectedRequestingDoctor?.value ?? '',
      requestingDoctorName: selectedRequestingDoctor?.label ?? '',
    })
  }, [selectedRequestingDoctor])

  const handleInputWalkInDoctor = () => {
    if (!selectedDrId) return
    setDynamicSeachParams({
      ...dynamicSearchParams,
      requestingDoctorId: selectedDrId ?? '',
      requestingDoctorName: inputWalkInDoctor ?? '',
    })
  }

  return (
    <ContentContainer
      title={dynamicSearchParams?.departmentName || title}
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3 -mt-2"
      hasSubtitle={true}
      onBack={() => {
        resetSearchDynamicParams()
        router.push(PAGE_URL.OUTPATIENT_DIAGNOSTICS)
      }}
      subtitleContent={<div className="h6-semiBold mb-2">{department}</div>}>
      <div className="h6-regular text-grey-500">
        {!isWalkInPatientSelected
          ? 'Access Outpatient Diagnostics, Ambulatory Services, or Drive-thru Services.'
          : 'Pick the healthcare service you’re looking for'}
      </div>
      <div className="grid grid-cols-2 gap-4 w-full">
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
          {isWalkInPatientSelected ? (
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
              error={
                isWalkInPatientSelected && !inputWalkInDoctor
                  ? 'Please enter the name of doctor'
                  : undefined
              }
            />
          ) : null}
        </div>
      </div>
      <SearchBar
        className="w-full"
        placeholder="Search for diagnostics and services"
        defaultValue={searchValue}
        onSearch={handleSearch}
        isSearching={isLoading}
      />
      <FilterSelection
        selectionOptions={BRANCH_LIST}
        activeSelection={selectedTab}
        onSelect={handleTabChange}
      />
      {!isQueryOk ? (
        <NoDataAvailable />
      ) : serviceList.length ? (
        <ServicesList
          truncatePreperation
          truncateTurnaroundTime
          onClick={value => onClickLaboratoryCard(value)}
          services={serviceList}
        />
      ) : (
        <NoSearchResults />
      )}
      {paginationData && paginationData.totalPages > 1 && (
        <div className="mt-6">
          <ListPagination
            {...paginationData}
            setCurrentPage={currentPageNumber => {
              onFilter({
                siteId:
                  Number(dynamicSearchParams?.siteId) !== 0
                    ? dynamicSearchParams.siteId?.toString() || ''
                    : '',
                departmentId:
                  dynamicSearchParams.departmentId?.toString() || '',
                search: dynamicSearchParams.search || '',
                pageNumber: currentPageNumber,
                pageSize:
                  paginationData?.pageSize || defaultPaginationParams.pageSize,
              })
            }}
          />
        </div>
      )}
      <GenericModal
        open={showGenericModal}
        confirmText="Okay"
        content="Please select your requesting doctor"
        onOpenChange={() => {
          setShowGenericModal(false)
        }}
        confirm={() => {
          setShowGenericModal(false)
        }}
      />
      <ConfirmationModal
        classNameConfirmText="!text-left"
        confirmMessage={`Do you want to modify the selected requesting doctors for the ${showUpdateDoctorModal.type} request?`}
        open={showUpdateDoctorModal.open}
        onYes={handleOnYesDoctorChange}
        onNo={() => {
          setShowUpdateDoctorModal({ open: false })
        }}
      />
    </ContentContainer>
  )
}

export default CategoryServicesPage
