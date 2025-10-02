/*
 * Created Date: March 4th 2025, 8:52:15 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 11th 2025, 5:17:12 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { FC, ReactNode, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import toast from 'react-hot-toast'
import DiagnosticsTableSearchFilter from '@/components/layouts/admin/diagnostics-and-procedure/DiagnosticsTableSearchFilter'
import ListPagination from '@/components/ui/pagination/Pagination'
import DataTable from '@/components/ui/table/DataTable'
import DateTimeCell from '@/components/ui/table/DateTimeCell'
import {
  getAdminDxFilterOptions,
  getCxiDiagnosticOrdersList,
  getDiagnosticDepartments,
} from '@/services/diagnosticService'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ADMIN_PAGE_URL,
  createdByOptions,
  DEPARTMENT_PARAMS,
  GENERIC_ERROR_MESSAGE,
} from '@/utils/fixtures'
import {
  replaceCountryCodeWithZeroOnMobile,
  toTitleCase,
  toTitleCaseWithAcronymsAndHyphenCaps,
} from '@/utils/stringHelper'

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const FOR_MANUAL_STATUS = ['For Cancellation', 'For Completion']

const DiagnosticProceduresManagement: FC = (): ReactNode => {
  const [diagnosticOrders, setDiagnosticOrders] = useState<AdminDxOrderTable[]>(
    [],
  )
  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)

  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const [currentPage, setCurrentPage] = useState<number>(
    defaultPaginationRequest.pageNumber,
  )
  const [siteFilterOptions, setSiteFilterOptions] = useState<
    FormSelectMultipleOptionsProps[]
  >([])
  const [departmentList, setDepartmentList] = useState<
    DiagnosticDepartmentsDataType[]
  >([])
  const [departmentFilterOptions, setDepartmentFilterOptions] = useState<
    FormSelectMultipleOptionsProps[]
  >([])
  const [statusFilterOptions, setStatusFilterOptions] = useState<
    FormSelectOptionsProps[]
  >([])

  const [filterRequest, setFilterRequest] = useState<FilterDetailsType[]>([])

  const [isLoading, setIsLoading] = useState<{
    departments: boolean
    bookings: boolean
    filters: boolean
  }>({
    departments: false,
    bookings: false,
    filters: false,
  })

  const fetchDepartment = async () => {
    setIsLoading({ ...isLoading, departments: true })
    const params: RequestDiagnosticDepartmentsDataType = {
      pxiTypeid: DEPARTMENT_PARAMS.PXI_TYPE_ID.DIAGNOSTICS,
      isCxiOnline: DEPARTMENT_PARAMS.CXI_ONLINE.TRUE,
    }

    const data = await getDiagnosticDepartments(params)

    const departmentList = data.departments.filter(item => item.pxiTypeId == 1)

    setDepartmentList(departmentList)

    setDepartmentFilterOptions(
      departmentList.map(department => ({
        label: department.description,
        value: department.departmentSiteId.toString(),
      })),
    )

    setIsLoading({ ...isLoading, departments: false })
  }

  const fetchFilterOptions = async () => {
    setIsLoading({ ...isLoading, filters: true })
    try {
      const { data, isSuccess, errorMessage } = await getAdminDxFilterOptions()

      if (isSuccess) {
        setSiteFilterOptions(
          data?.sites
            ?.filter(data => data.site !== 'Medical Mall')
            .map((site: AdminDxFilterSiteType) => ({
              label: site.site,
              value: site.id.toString(),
            })) || [],
        )

        setStatusFilterOptions(
          data?.statuses?.map((status: AdminDxFilterStatusType) => ({
            label: status.status,
            value: status.id.toString(),
          })) || [],
        )
      } else {
        toast.error(errorMessage)
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Pharmacy Filter Options error: ',
        error ?? GENERIC_ERROR_MESSAGE,
      )
      toast.error(GENERIC_ERROR_MESSAGE)
    } finally {
      setIsLoading({ ...isLoading, filters: false })
    }
  }

  const fetchBooking = async () => {
    setIsLoading({ ...isLoading, bookings: true })
    try {
      const {
        data,
        totalRecords,
        pageNumber,
        pageSize,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      } = await getCxiDiagnosticOrdersList({
        filters: filterRequest,
        pagination: paginationRequest,
      })

      setDiagnosticOrders(data)
      setPagination({
        totalRecords,
        pageNumber,
        pageSize,
        totalPages,
        hasNextPage,
        hasPreviousPage,
      })

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Fetch Diagnostic Booking Order error: ',
        error?.message ?? 'An error occurred',
      )
    } finally {
      setIsLoading({ ...isLoading, bookings: false })
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      fetchDepartment()
      fetchFilterOptions()
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (!isLoading.bookings) {
      fetchBooking()
    }
  }, [paginationRequest, filterRequest])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  const handleSiteSelectionChange = useCallback(
    (siteIds: string[]) => {
      setDepartmentFilterOptions([])

      if (siteIds.length === 0) {
        setDepartmentFilterOptions(
          departmentList.map(department => ({
            label: department.description,
            value: department.departmentId.toString(),
          })),
        )
      } else if (siteIds.length > 0) {
        const filteredDepartments = departmentList.filter(department =>
          department.siteIds.some(id => siteIds.includes(id.toString())),
        )
        setDepartmentFilterOptions(
          filteredDepartments.map(department => ({
            label: department.description,
            value: department.departmentId.toString(),
          })),
        )
      }
    },
    [departmentList],
  )

  const handleSearch = (filterValues: AdminDxTableSearchFilterForm) => {
    const { requestNo, patientName, site, department, status, createdBy } =
      filterValues

    const filters: FilterDetailsType[] = [
      requestNo && {
        fieldName: 'requestNo',
        operator: 'contains',
        value: requestNo,
      },
      patientName && {
        fieldName: 'patientName',
        operator: 'contains',
        value: patientName,
      },
      !isEmpty(site) && {
        fieldName: 'SiteId',
        operator: 'eq',
        value: site.map(Number),
      },
      !isEmpty(department) && {
        fieldName: 'DepartmentsId',
        operator: 'eq',
        value: department.map(Number),
      },
      status && {
        fieldName: 'statusId',
        operator: 'eq',
        value: [Number(status)],
      },
      createdBy && {
        fieldName: 'createdBy',
        operator: 'contains',
        value: createdBy,
      },
    ].filter(Boolean) as FilterDetailsType[]

    setFilterRequest(filters)
    setPaginationRequest(defaultPaginationRequest)
  }

  const columns: {
    key: AdminDxOrderTableColumns
    label: string
    render?: (row: AdminDxOrderTable) => ReactNode
  }[] = [
    {
      key: 'requestId',
      label: 'Request #',
      render: (row: AdminDxOrderTable) => (
        <Link
          href={`${ADMIN_PAGE_URL.DIAGNOSTICS_AND_PROCEDURES}/${row.requestId}`}
          className="!body-semibold text-primary font-semibold hover:underline">
          {row.requestNo}
        </Link>
      ),
    },
    {
      key: 'createdAt',
      label: 'Transaction Date',
      render: (row: AdminDxOrderTable) => (
        <DateTimeCell value={row?.createdAt} />
      ),
    },
    {
      key: 'patientName',
      label: 'Patient Name',
      render: (row: AdminDxOrderTable) => (
        <p className="text-textPrimary">{toTitleCase(row.patientName)}</p>
      ),
    },
    {
      key: 'birthDay',
      label: 'Birthday',
      render: (row: AdminDxOrderTable) => (
        <p className="text-textPrimary">
          {formatDateTime(new Date(row?.birthDay), 'PP')}
        </p>
      ),
    },
    {
      key: 'mobileNo',
      label: 'Mobile Number',
      render: (row: AdminDxOrderTable) => (
        <p className="text-textPrimary">
          {replaceCountryCodeWithZeroOnMobile(row.mobileNo)}
        </p>
      ),
    },
    {
      key: 'site',
      label: 'Site',
    },
    {
      key: 'appointmentDate',
      label: 'Appointment Date',
      render: (row: AdminDxOrderTable) => {
        const dates = row?.appointmentDate

        const formatted = Array.isArray(dates)
          ? dates.map(date => formatDateTime(new Date(date), 'PP')).join(', ')
          : dates
            ? formatDateTime(new Date(dates), 'PP')
            : ''

        return <p className="text-textPrimary">{formatted}</p>
      },
    },
    {
      key: 'departments',
      label: 'Department',
      render: (row: AdminDxOrderTable) => (
        <p className="text-textPrimary">{row.departments}</p>
      ),
    },
    {
      key: 'listOfDiagnostics',
      label: 'List of Diagnostics and Procedures',
      render: (row: AdminDxOrderTable) => {
        if (row.listOfDiagnostics.split(', ').length > 3) {
          return (
            <p className="text-textPrimary">
              {toTitleCaseWithAcronymsAndHyphenCaps(
                row.listOfDiagnostics.split(', ').slice(0, 3).join(', '),
              )}
              ...
            </p>
          )
        } else {
          return (
            <p className="text-textPrimary">
              {toTitleCaseWithAcronymsAndHyphenCaps(row.listOfDiagnostics)}
            </p>
          )
        }
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: AdminDxOrderTable) => (
        <p
          className={clsx('text-textPrimary', {
            '!text-error-500': row.status.some(status =>
              FOR_MANUAL_STATUS.includes(status),
            ),
          })}>
          {row.status.join(', ')}
        </p>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-2">
      <p className="h3-bold text-textTertiary text-right">
        Diagnostics and Procedures <br /> Booking Management
      </p>
      <p className="h3-bold text-darkLabel">
        Diagnostics and Procedures Booking
      </p>
      <p className="h6-regular text-lightBlue">
        Here you can view and manage all Diagnostics and Procedures Booking
      </p>
      <DiagnosticsTableSearchFilter
        siteOptions={siteFilterOptions}
        departmentOptions={departmentFilterOptions}
        statusOptions={statusFilterOptions}
        createdByOptions={createdByOptions}
        loading={Object.values(isLoading).some(loading => loading === true)}
        onSiteChange={siteIds => handleSiteSelectionChange(siteIds)}
        onSearch={filterValues => handleSearch(filterValues)}
      />
      <DataTable
        data={{ data: diagnosticOrders }}
        columns={columns}
        loading={isLoading.bookings}
        totalCountLabel="All Requests"
        totalRecords={pagination?.totalRecords}
        hasSearch={filterRequest.length > 0}
      />
      {pagination && pagination.totalPages > 1 && (
        <ListPagination {...pagination} setCurrentPage={setCurrentPage} />
      )}
    </div>
  )
}

export default DiagnosticProceduresManagement
