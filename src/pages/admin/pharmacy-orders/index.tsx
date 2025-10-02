/*
 * Created Date: February 9th 2025, 10:55:12 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 11th 2025, 5:24:38 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import toast from 'react-hot-toast'
import PharmaTableSearchFilter from '@/components/layouts/admin/pharmacy-orders/PharmaTableSearchFilter'
import ListPagination from '@/components/ui/pagination/Pagination'
import DataTable from '@/components/ui/table/DataTable'
import DateTimeCell from '@/components/ui/table/DateTimeCell'
import {
  getMedicineOrdersList,
  getPharmaFilterOptions,
} from '@/services/pharmacyService'
import { ADMIN_PAGE_URL, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const FOR_CANCELLATION = 'For Cancellation'

const PharmacyOrdersManagement: FC = (): ReactNode => {
  const [medicines, setMedicineOrders] = useState<AdminPharmacyOrder[]>([])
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
    orders: boolean
  }>({
    filters: false,
    orders: false,
  })

  const fetchOrders = async () => {
    setIsLoading({ ...isLoading, orders: true })
    const {
      data,
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    }: GetMedicineOrdersResponseType = await getMedicineOrdersList({
      filters: filterRequest,
      pagination: paginationRequest,
    })

    setMedicineOrders(data)
    setPagination({
      totalRecords,
      pageNumber,
      pageSize,
      totalPages,
      hasNextPage,
      hasPreviousPage,
    })
    setIsLoading({ ...isLoading, orders: false })
  }

  const fetchFilterOptions = async () => {
    setIsLoading({ ...isLoading, filters: true })
    try {
      const { data, isSuccess, errorMessage } = await getPharmaFilterOptions()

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
      fetchOrders()
      fetchFilterOptions()
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (!isLoading.orders) {
      fetchOrders()
    }
  }, [paginationRequest, filterRequest])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  const handleSearch = (filterValues: AdminDxTableSearchFilterForm) => {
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
    key: AdminPharmacyTableColumns
    label: string
    // eslint-disable-next-line no-unused-vars
    render?: (row: AdminPharmacyOrder) => ReactNode
  }[] = [
    {
      key: 'requestId',
      label: 'Request #',
      render: (row: AdminPharmacyOrder) => (
        <Link
          href={`${ADMIN_PAGE_URL.PHARMACY_ORDERS}/${row.requestId}`}
          className="!body-semibold text-primary font-semibold hover:underline">
          {row.requestNo}
        </Link>
      ),
    },
    {
      key: 'createdAt',
      label: 'Transaction Date',
      render: (row: AdminPharmacyOrder) => (
        <DateTimeCell value={row?.createdAt} />
      ),
    },
    { key: 'patientNo', label: 'Patient No.' },
    { key: 'patientName', label: 'Patient Name' },
    { key: 'mobileNo', label: 'Mobile Number' },
    {
      key: 'site',
      label: 'Site',
      render: (row: AdminPharmacyOrder) => <span>{row.site.site}</span>,
    },
    {
      key: 'listOfMedicines',
      label: 'List of Medicines',
      render: (row: AdminPharmacyOrder) => {
        if (row.listOfMedicines.split(', ').length > 3) {
          return (
            <p className="text-textPrimary">
              {row.listOfMedicines.split(', ').slice(0, 3).join(', ')}...
            </p>
          )
        } else {
          return <p className="text-textPrimary">{row.listOfMedicines}</p>
        }
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: AdminPharmacyOrder) => (
        <span
          className={clsx('text-textPrimary', {
            '!text-error-500':
              row.status.status.toUpperCase() ===
              FOR_CANCELLATION.toUpperCase(),
          })}>
          {row.status.status}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-2">
      <p className="h3-bold text-textTertiary text-right">
        Medicine Order Management
      </p>
      <p className="h3-bold text-darkLabel">Medicine Order</p>
      <p className="h6-regular text-lightBlue">
        Here you can view and manage all Medicine Order.
      </p>
      <PharmaTableSearchFilter
        siteOptions={siteFilterOptions}
        statusOptions={statusFilterOptions}
        loading={Object.values(isLoading).some(loading => loading === true)}
        onSearch={filterValues => handleSearch(filterValues)}
      />
      <DataTable
        data={{ data: medicines }}
        columns={columns}
        loading={isLoading.orders}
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

export default PharmacyOrdersManagement
