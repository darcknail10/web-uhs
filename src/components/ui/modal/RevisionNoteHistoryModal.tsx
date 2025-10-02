/*
 * Created Date: July 3rd 2025, 1:50:07 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 27th 2025, 9:39:50 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC } from 'react'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'

interface IRevisionNoteHistoryModal {
  open: boolean
  onOpenChange: () => void
  defaultOpen?: boolean
  modal?: boolean
  title: string
  data: RevisionNoteHistoryType[]
}

const RevisionNoteHistoryModal: FC<IRevisionNoteHistoryModal> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  data,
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
        className="flex flex-col max-w-[700px] gap-4 bg-white max-h-[80%]">
        <DialogHeader>
          <DialogTitle className="pb-2">
            {title || 'Revision Note History'}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-1 h-full overflow-y-scroll">
          {data.length > 0 ? (
            data.map(revisionNote => (
              <div
                key={revisionNote.trans_no}
                className="border-b border-b-stroke pt-2 pb-3">
                <p className="body-semibold text-sm">{revisionNote.msg}</p>
                <p className="text-xs">{revisionNote.date_created}</p>
              </div>
            ))
          ) : (
            <p>No revision history yet</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default RevisionNoteHistoryModal
