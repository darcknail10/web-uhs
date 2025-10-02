/*
 * Created Date: January 17th 2025, 8:00:53 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 19th 2025, 12:02:26 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import SearchFilterForm from '@/components/forms/SearchFilterForm'
import { DialogProps } from '@radix-ui/react-dialog'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'

type SearchFilterModalProps = DialogProps &
  DialogContentAddtlProps & {
    filters: SearchFilterType
    setFilters: (_filters: SearchFilterType) => void
  }

const SearchFilterModal: FC<SearchFilterModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  filters,
  setFilters,
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[620px] gap-3">
        <DialogHeader>
          <DialogTitle className="h4-bold">Search Filter</DialogTitle>
          <SearchFilterForm
            filters={filters}
            setFilters={setFilters}
            closeModal={() => onOpenChange?.(false)}
          />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default SearchFilterModal
