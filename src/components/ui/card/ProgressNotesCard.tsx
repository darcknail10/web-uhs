/*
 * Created Date: July 7th 2025, 10:01:20 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 9:25:15 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useState } from 'react'
import ProgressNotesHeader from '@/components/layouts/inpatient/ProgressNotesHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import CommentsModal from '@/components/ui/modal/CommentsModal'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import { progressNoteStatus } from '@/services/doctorService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

interface IProgressNotesCardProps {
  residentName: string
  createdDate: string
  soap: string
  showButton: ShowProgressNotesButtonType
  trans_no: number
  account_no: string
  event_date: string
  event_time: string
  resi_code: string
  dr_status: string
  prog_notes_date_approved: string
  ap_prog_notes_date_approved: string
}

const ProgressNotesCard: React.FC<IProgressNotesCardProps> = ({
  residentName,
  createdDate,
  soap,
  showButton,
  trans_no,
  account_no,
  event_date,
  event_time,
  resi_code,
  dr_status,
  prog_notes_date_approved,
  ap_prog_notes_date_approved,
}): ReactNode => {
  const dateAndYear: string = formatDateTime(
    new Date(createdDate),
    DATETIME_FORMAT.FULLMONTHNAME_DATE_YEAR,
  )

  const time: string = formatDateTime(
    new Date(createdDate),
    DATETIME_FORMAT.HOUR_12,
  )

  const datetime: string = formatDateTime(
    new Date(createdDate),
    DATETIME_FORMAT.FULLMONTHNAME_DATE_YEAR_HH_MM,
  )

  const [isApproveModalOpen, setIsApproveModalOpen] = useState<boolean>(false)

  const [isRevokeModalOpen, setIsRevokeModalOpen] = useState<boolean>(false)

  const [isCommentModalOpen, setIsCommentModalOpen] = useState<boolean>(false)

  const handleApproveClick = () => {
    setIsApproveModalOpen(true)
  }

  const handleRevokeClick = () => {
    setIsRevokeModalOpen(true)
  }

  const getShowButton = (): ReactNode | undefined => {
    if (showButton === 'approve') {
      return (
        <Button
          className="bodysub-bold normal-case rounded-xl w-full"
          onClick={handleApproveClick}>
          {`Approve Progress Note - ${time.toLowerCase()}?`}
        </Button>
      )
    }

    if (showButton === 'revoke') {
      const approvalDate: string =
        ap_prog_notes_date_approved || prog_notes_date_approved

      return (
        <div className="flex flex-col gap-1">
          <Button
            className="bg-lightYellow bodysub-bold capitalize text-textPrimary rounded-xl w-full hover:bg-lightYellow/90"
            onClick={handleRevokeClick}>
            Revoke Approval?
          </Button>
          <p className="text-center bodysub-regular text-secondary">
            Approved on: {approvalDate}
          </p>
        </div>
      )
    }

    return undefined
  }

  const handleConfirmApprove = async () => {
    await progressNoteStatus({
      account_no,
      event_date,
      resi_code,
      trans_no,
      is_approve: true,
      dr_status,
    })
    window.location.reload()
    setIsApproveModalOpen(false)
  }

  const handleConfirmRevoke = async () => {
    await progressNoteStatus({
      account_no,
      event_date,
      resi_code,
      trans_no,
      is_approve: false,
      dr_status,
    })
    window.location.reload()
    setIsRevokeModalOpen(false)
  }

  return (
    <>
      <Card className="p-4">
        <CardContent className="p-0">
          <ProgressNotesHeader
            residentName={residentName}
            eventTime={event_time}
            handleCommentButtonClick={() => setIsCommentModalOpen(true)}
          />
          <div className="flex flex-col gap-3 pt-2">
            {getShowButton()}
            <div className="text-secondary">
              <p className="bodysub-semibold">SOAP</p>
              <p className="bodysub-regular whitespace-pre-line break-words">
                {soap}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      <ConfirmationModal
        confirmMessage={`Approve PN of ${residentName}?`}
        open={isApproveModalOpen}
        onOpenChange={setIsApproveModalOpen}
        onYes={handleConfirmApprove}
        onNo={() => setIsApproveModalOpen(false)}
        className="w-[400px] gap-2"
        width={400}
        onYesMessage="Confirm Approval"
        onNoMessage="Cancel"
        confirmMessageSubText={datetime}
        buttonsClassName="flex-col gap-4 w-full"
        classNameSubText="text-sm text-muted-foreground text-base"
      />
      <ConfirmationModal
        confirmMessage={`Revoke Approval PN of ${residentName}?`}
        open={isRevokeModalOpen}
        onOpenChange={setIsRevokeModalOpen}
        onYes={handleConfirmRevoke}
        onNo={() => setIsRevokeModalOpen(false)}
        className="w-[400px] gap-2"
        width={400}
        onYesMessage="Revoke"
        onNoMessage="Cancel"
        confirmMessageSubText={datetime}
        buttonsClassName="flex-col gap-4 w-full"
        colorConfirmBtn="bg-lightYellow bodysub-bold capitalize text-textPrimary hover:bg-lightYellow/90"
        classNameSubText="text-sm text-muted-foreground text-base"
      />
      <CommentsModal
        title={`${dateAndYear} - Progress Notes History`}
        open={isCommentModalOpen}
        onOpenChange={setIsCommentModalOpen}
        account_no={account_no}
        resi_code={resi_code}
        trans_no={trans_no}
        event_date={event_date}
        dr_status={dr_status}
      />
    </>
  )
}

export default ProgressNotesCard
