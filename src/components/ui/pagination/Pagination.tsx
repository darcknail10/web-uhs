/*
 * Created Date: January 16th 2025, 11:04:43 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 27th 2025, 2:02:05 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

interface IPageNumberProps {
  pageNumber: number
  isActive: boolean
  setCurrentPage: (_number: number) => void
}

interface IListPaginationProps extends PaginationDetailsType {
  setCurrentPage: (_number: number) => void
}

const PageNumber: React.FC<IPageNumberProps> = ({
  pageNumber,
  isActive,
  setCurrentPage,
}: IPageNumberProps) => (
  <PaginationItem>
    <PaginationLink
      isActive={isActive}
      onClick={() => setCurrentPage(pageNumber)}>
      {pageNumber}
    </PaginationLink>
  </PaginationItem>
)

const ListPagination: React.FC<IListPaginationProps> = ({
  pageNumber,
  totalPages,
  setCurrentPage,
}: IListPaginationProps): ReactNode => (
  <Pagination className="hover:cursor-pointer">
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious
          disabled={pageNumber === 1}
          onClick={() => setCurrentPage(pageNumber - 1)}
        />
      </PaginationItem>

      {/* display first page button */}
      {pageNumber !== 1 && (
        <PageNumber
          pageNumber={1}
          isActive={false}
          setCurrentPage={setCurrentPage}
        />
      )}

      {pageNumber - 1 > 1 && (
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
      )}

      {/* display active page button */}
      <PageNumber
        pageNumber={pageNumber}
        isActive={true}
        setCurrentPage={setCurrentPage}
      />

      {/* display buttons for next 2 pages, then ellipsis */}
      {pageNumber + 1 < totalPages && (
        <PageNumber
          pageNumber={pageNumber + 1}
          isActive={false}
          setCurrentPage={setCurrentPage}
        />
      )}
      {pageNumber + 2 < totalPages && (
        <PageNumber
          pageNumber={pageNumber + 2}
          isActive={false}
          setCurrentPage={setCurrentPage}
        />
      )}
      {pageNumber + 3 < totalPages && (
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
      )}

      {/* display last page button */}
      {pageNumber !== totalPages && (
        <PageNumber
          pageNumber={totalPages}
          isActive={false}
          setCurrentPage={setCurrentPage}
        />
      )}

      <PaginationItem>
        <PaginationNext
          disabled={pageNumber === totalPages}
          onClick={() => setCurrentPage(pageNumber + 1)}
        />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
)

export default ListPagination
