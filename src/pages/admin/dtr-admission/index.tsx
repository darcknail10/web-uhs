/*
 * Created Date: February 10th 2025, 11:03:59 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 11th 2025, 5:23:02 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'
import { isEmpty } from 'lodash'
import toast from 'react-hot-toast'
import DtrTableSearchFilter from '@/components/layouts/admin/dtr-admission/DtrTableSearchFilter'
import ListPagination from '@/components/ui/pagination/Pagination'
import DataTable from '@/components/ui/table/DataTable'
import DateTimeCell from '@/components/ui/table/DateTimeCell'
import {
  getCXiDTRAdmissionList,
  getCXiDtrFilterOptions,
} from '@/services/dtrXCXiService'
import { ADMIN_PAGE_URL, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const DtrAdmissionManagement: FC = (): ReactNode => {
  const [admissions, setAdmissions] = useState<AdminDtrAdmission[]>([])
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
  const [statusFilterOptions, setStatusFilterOptions] = useState<
    FormSelectOptionsProps[]
  >([])

  const [filterRequest, setFilterRequest] = useState<FilterDetailsType[]>([])

  const [isLoading, setIsLoading] = useState<{
    filters: boolean
    requests: boolean
  }>({
    filters: false,
    requests: false,
  })

  const fetchRequests = async () => {
    setIsLoading({ ...isLoading, requests: true })
    const {
      data,
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    }: GetCXiDTRAdmissionsResponseType = await getCXiDTRAdmissionList({
      filters: filterRequest,
      pagination: paginationRequest,
    })

    setAdmissions(data)
    setPagination({
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    })
    setIsLoading({ ...isLoading, requests: false })
  }

  const fetchFilterOptions = async () => {
    setIsLoading({ ...isLoading, filters: true })
    try {
      const { data, isSuccess, errorMessage } = await getCXiDtrFilterOptions()

      if (isSuccess) {
        setSiteFilterOptions(
          data?.sites?.map((site: AdminPharmacyFilterSiteType) => ({
            label: site.site,
            value: site.id.toString(),
          })) || [],
        )

        setStatusFilterOptions(
          data?.statuses?.map((status: AdminPharmacyFilterStatusType) => ({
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

  useEffect(() => {
    const fetchData = async () => {
      fetchRequests()
      fetchFilterOptions()
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (!isLoading.requests) {
      fetchRequests()
    }
  }, [paginationRequest, filterRequest])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  const handleSearch = (filterValues: AdminDtrTableSearchFilterForm) => {
    const { requestNo, patientName, site, status } = filterValues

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
        fieldName: 'site.id',
        operator: 'eq',
        value: site.map(Number),
      },
      status && {
        fieldName: 'status.id',
        operator: 'eq',
        value: Number(status),
      },
    ].filter(Boolean) as FilterDetailsType[]

    setFilterRequest(filters)
    setPaginationRequest(defaultPaginationRequest)
  }

  const columns: {
    key: AdminDtrAdmissionTableColumns
    label: string
    render?: (row: AdminDtrAdmission) => ReactNode
  }[] = [
    {
      key: 'requestNo',
      label: 'Request #',
      render: (row: AdminDtrAdmission) => (
        <Link
          href={`${ADMIN_PAGE_URL.DTR_ADMISSION}/${row.requestId}`}
          className="!body-semibold text-primary font-semibold hover:underline">
          {row.requestNo}
        </Link>
      ),
    },
    {
      key: 'createdAt',
      label: 'Transaction Date',
      render: (row: AdminDtrAdmission) => (
        <DateTimeCell value={row?.createdAt} />
      ),
    },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'mobileNo', label: 'Mobile Number' },
    {
      key: 'site',
      label: 'Site',
      render: (row: AdminDtrAdmission) =>
        typeof row.site === 'object' && <span>{row.site?.site}</span>,
    },
    { key: 'admissionDate', label: 'Admission Date' },
    { key: 'attendingPhysician', label: 'Attending Physician' },
    {
      key: 'typeOfRoom',
      label: 'Type of Room',
      render: (row: AdminDtrAdmission) => (
        <span className="text-textPrimary">{row.typeOfRoom}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: AdminDtrAdmission) =>
        typeof row.status === 'object' ? (
          <span>{row.status.status}</span>
        ) : null,
    },
  ]

  return (
    <div className="flex flex-col gap-2">
      <p className="h3-bold text-textTertiary text-right">
        DTR Admission Management
      </p>
      <p className="h3-bold text-darkLabel">DTR Admission</p>
      <p className="h6-regular text-lightBlue">
        Here you can view and manage all DTR Admission request.
      </p>
      <DtrTableSearchFilter
        siteOptions={siteFilterOptions}
        statusOptions={statusFilterOptions}
        loading={Object.values(isLoading).some(loading => loading === true)}
        onSearch={filterValues => handleSearch(filterValues)}
      />
      <DataTable
        data={{ data: admissions }}
        columns={columns}
        loading={isLoading.requests}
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

export default DtrAdmissionManagement
