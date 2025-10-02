/*
 * Created Date: February 7th 2025, 10:08:48 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 26th 2025, 10:24:00 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import ListPagination from '@/components/ui/pagination/Pagination'
import DataTable from '@/components/ui/table/DataTable'
import UserAddIcon from '@/public/icons/user-add.svg'
import { getAdminUsers } from '@/services/userAdminService'
import useAdminProfileStore from '@/state/useAdminStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import { ADMIN_PAGE_URL, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const defaultPageSize: number = 10
const defaultPaginationRequest: PaginationRequestType = {
  pageNumber: 1,
  pageSize: defaultPageSize,
}

const UserManagement = (): ReactNode => {
  const router = useRouter()
  const { setProfileForEdit, setProfile } = useAdminProfileStore()
  const [users, setUsers] = useState<UsersAdminDataType[]>([])
  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)

  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const [currentPage, setCurrentPage] = useState<number>(
    defaultPaginationRequest.pageNumber,
  )
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const {
          data,
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        }: GedAdminResponseDataType = await getAdminUsers({
          pagination: paginationRequest,
        })

        setUsers(data)
        setProfile(data)
        setPagination({
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        })
      } catch (error) {
        console.error('fetchdData error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [paginationRequest])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  const handleCreateUser = () => {
    setProfileForEdit('')
    router.push(ADMIN_PAGE_URL.CREATE_USER)
  }

  const columns: {
    key: AdminUsersTableColumns
    label: string
    render?: (row: UsersAdminDataType) => ReactNode
  }[] = [
    {
      key: 'name',
      label: 'Name',
      render: (row: UsersAdminDataType) => (
        <p className="text-textPrimary">{`${row.firstName} ${row.lastName}`}</p>
      ),
    },
    { key: 'department', label: 'Department' },
    { key: 'emailAddress', label: 'Email Address' },
    { key: 'role', label: 'Role' },
    {
      key: 'dateCreated',
      label: 'Date Created',
      render: (row: UsersAdminDataType) => (
        <p className="text-textPrimary">
          {formatDateTime(new Date(row.dateCreated), 'PP, pp')}
        </p>
      ),
    },
  ]

  const renderToolbar = (): ReactNode => {
    return (
      <Button
        size="lg"
        className="normal-case cursor-pointer rounded-xl"
        disabled={isLoading}
        onClick={handleCreateUser}>
        <Image
          alt="Philippines"
          src={UserAddIcon}
          className="w-[25px]"
          width={18}
          height={18}
        />
        <span className="h6-bold">Create User</span>
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="h3-bold text-textTertiary text-right">User Management</p>
      <p className="h3-bold text-darkLabel">Users</p>
      <p className="h6-regular text-lightBlue">
        Here you can manage your users.
      </p>
      <DataTable
        data={{ data: users }}
        columns={columns}
        totalCountLabel="All Users"
        totalRecords={pagination?.totalRecords}
        loading={isLoading}
        customToolbar={renderToolbar()}
      />
      {pagination && pagination.totalPages > 1 && (
        <ListPagination {...pagination} setCurrentPage={setCurrentPage} />
      )}
    </div>
  )
}

export default UserManagement
