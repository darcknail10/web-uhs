/*
 * Created Date: February 9th 2025, 11:00:15 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode } from 'react'
import clsx from 'clsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import SkeletonDataTable from '../loader/SkeletonDataTable'
import DataTableEmptyState from '../placeholder/DataTableEmptyState'
import NoSearchResults from '../placeholder/NoSearchResults'

interface Column<T> {
  key: keyof T
  label: string
  // eslint-disable-next-line no-unused-vars
  render?: (row: T) => React.ReactNode
}

interface DataTableProps<T> {
  data: { data: T[]; pagination?: PaginationDetailsType }
  columns: Column<T>[]
  rowsPerPage?: number
  totalCountLabel?: string
  totalRecords?: number
  headerClassName?: string
  loading?: boolean
  customToolbar?: ReactNode
  hasSearch?: boolean
}

const DataTable = <T,>({
  data,
  columns,
  totalCountLabel,
  totalRecords,
  headerClassName,
  loading,
  customToolbar,
  hasSearch = false,
}: DataTableProps<T>) => {
  return (
    <div className="w-full border rounded-md bg-white shadow-md mt-2">
      <div className="flex flex-row items-center px-4 py-6">
        {totalCountLabel && typeof totalRecords === 'number' && (
          <div className="flex flex-row items-center gap-2 w-fit">
            <p className="h5 font-semibold text-darkBlue">{totalCountLabel}</p>
            <p className="bg-grey-50 !body-regular rounded-full px-2 text-sm text-textTertiary">
              {totalRecords}
            </p>
          </div>
        )}
        {customToolbar && <div className="ml-auto">{customToolbar}</div>}
      </div>

      {loading ? (
        <SkeletonDataTable rows={10} columns={5} />
      ) : (
        <Table aria-labelledby="admin-data-table">
          <TableHeader className="bg-grey-50 border-y border-stroke">
            <TableRow>
              {columns.map(col => (
                <TableHead
                  key={col.key as string}
                  className={clsx('!text-textTertiary', headerClassName)}>
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.data.length > 0 ? (
              data.data.map((row, index) => (
                <TableRow key={index}>
                  {columns.map(col => (
                    <TableCell key={col.key as string}>
                      {col.render ? col.render(row) : (row[col.key] as string)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  {hasSearch ? <NoSearchResults /> : <DataTableEmptyState />}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </div>
  )
}

export default DataTable
