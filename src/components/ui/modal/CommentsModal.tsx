import { FC, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import ProgressNotesComment from '@/components/layouts/doctors/ProgressNotesComment'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import retryIcon from '@/public/icons/retry-icon.svg'
import { DialogProps } from '@radix-ui/react-dialog'

import { Dialog, DialogContent, DialogHeader } from '../dialog'

type ICommentsModalProps = DialogProps &
  DialogContentAddtlProps & {
    title?: string
    width?: number
    className?: string
    account_no: string
    resi_code: string
    trans_no: number
    event_date: string
    dr_status: string
  }

const CommentsModal: FC<ICommentsModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  title,
  width = 390,
  className,
  account_no,
  resi_code,
  trans_no,
  event_date,
  dr_status,
}) => {
  const [counter, setCounter] = useState<number>(0)

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className={cn(
          'flex flex-col gap-3 min-h-[278px]',
          className,
          `min-w-[${width}px]`,
        )}>
        <DialogHeader>
          <div className="flex justify-between mr-4">
            <p
              className={clsx(
                { hidden: !title },
                'h4 font-bold text-textPrimary',
              )}>
              {title}
            </p>
            <Button
              variant="plain"
              size="sm"
              className="px-6 text-sm flex items-center gap-1 w-fit pt-0"
              onClick={() => setCounter(counter + 1)}>
              <Image src={retryIcon} alt="" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 pt-3">
          <ProgressNotesComment
            onRefresh={counter}
            account_no={account_no}
            resi_code={resi_code}
            trans_no={trans_no}
            event_date={event_date}
            dr_status={dr_status}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CommentsModal
