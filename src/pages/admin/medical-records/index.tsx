/*
 * Created Date: May 6th 2025, 10:04:19 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 11th 2025, 5:31:17 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import toast from 'react-hot-toast'
import MedRecordsTableSearchFilter from '@/components/layouts/admin/medical-records/MedRecordsTableSearchFilter'
import ListPagination from '@/components/ui/pagination/Pagination'
import DataTable from '@/components/ui/table/DataTable'
import DateTimeCell from '@/components/ui/table/DateTimeCell'
import {
  getMedicalRecordsFilterOptions,
  getMedicalRecordsList,
} from '@/services/recordsService'
import { ADMIN_PAGE_URL, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const FOR_CANCELLATION = 'For Cancellation'

const MedicalRecordsManagement: FC = (): ReactNode => {
  const [requests, setRecordsRequests] = useState<AdminMedicalRecords[]>([])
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
    }: GetMedicalRecordsResponseType = await getMedicalRecordsList({
      filters: filterRequest,
      pagination: paginationRequest,
    })

    setRecordsRequests(data)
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
      const { data, isSuccess, errorMessage } =
        await getMedicalRecordsFilterOptions()

      if (isSuccess) {
        setSiteFilterOptions(
          data?.sites?.map((site: AdminMedRecordsFilterSiteType) => ({
            label: site.site,
            value: site.id.toString(),
          })) || [],
        )

        setStatusFilterOptions(
          data?.statuses?.map((status: AdminMedRecordsFilterStatusType) => ({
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
        'Get Medical Records Options error: ',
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

  const handleSearch = (filterValues: AdminMedRecordsTableSearchFilterForm) => {
    const { requestNo, accountNo, patientName, site, status } = filterValues

    const filters: FilterDetailsType[] = [
      requestNo && {
        fieldName: 'requestNo',
        operator: 'contains',
        value: requestNo,
      },
      accountNo && {
        fieldName: 'accountNo',
        operator: 'contains',
        value: accountNo,
      },
      patientName && {
        fieldName: 'patientName',
        operator: 'contains',
        value: patientName,
      },
      !isEmpty(site) && {
        fieldName: 'siteId',
        operator: 'eq',
        value: site.map(Number),
      },
      status && {
        fieldName: 'statusId',
        operator: 'eq',
        value: Number(status),
      },
    ].filter(Boolean) as FilterDetailsType[]

    setFilterRequest(filters)
    setPaginationRequest(defaultPaginationRequest)
  }

  const columns: {
    key: AdminMedRecordsTableColumns
    label: string
    // eslint-disable-next-line no-unused-vars
    render?: (row: AdminMedicalRecords) => ReactNode
  }[] = [
    {
      key: 'requestId',
      label: 'Request #',
      render: (row: AdminMedicalRecords) => (
        <Link
          href={`${ADMIN_PAGE_URL.MEDICAL_RECORDS}/${row.requestId}`}
          className="!body-semibold text-primary font-semibold hover:underline">
          {row.requestNo}
        </Link>
      ),
    },
    {
      key: 'createdAt',
      label: 'Transaction Date',
      render: (row: AdminMedicalRecords) => (
        <DateTimeCell value={row?.createdAt} />
      ),
    },
    {
      key: 'accountNo',
      label: 'Account No.',
      render: (row: AdminMedicalRecords) => {
        if (row.accountNo.split(', ').length > 3) {
          return (
            <p className="text-textPrimary">
              {row.accountNo.split(', ').slice(0, 3).join(', ')}...
            </p>
          )
        } else {
          return <p className="text-textPrimary">{row.accountNo}</p>
        }
      },
    },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'mobileNo', label: 'Mobile Number' },
    {
      key: 'site',
      label: 'Site',
      render: (row: AdminMedicalRecords) => <span>{row.site}</span>,
    },
    {
      key: 'listOfMedicalRecords',
      label: 'List of Requested Medical Records',
      render: (row: AdminMedicalRecords) => {
        if (row.listOfMedicalRecords.split(', ').length > 3) {
          return (
            <p className="text-textPrimary">
              {row.listOfMedicalRecords.split(', ').slice(0, 3).join(', ')}...
            </p>
          )
        } else {
          return <p className="text-textPrimary">{row.listOfMedicalRecords}</p>
        }
      },
    },
    { key: 'attendingPhysician', label: 'Attending Physician' },

    {
      key: 'status',
      label: 'Status',
      render: (row: AdminMedicalRecords) => (
        <span
          className={clsx('text-textPrimary', {
            '!text-error-500':
              row.status.toUpperCase() === FOR_CANCELLATION.toUpperCase(),
          })}>
          {row.status}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-2">
      <p className="h3-bold text-textTertiary text-right">
        Medical Records Management
      </p>
      <p className="h3-bold text-darkLabel">Medical Records</p>
      <p className="h6-regular text-lightBlue">
        Here you can view and manage all Medical Records request
      </p>
      <MedRecordsTableSearchFilter
        siteOptions={siteFilterOptions}
        statusOptions={statusFilterOptions}
        loading={Object.values(isLoading).some(loading => loading === true)}
        onSearch={filterValues => handleSearch(filterValues)}
      />
      <DataTable
        data={{ data: requests }}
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

export default MedicalRecordsManagement
