'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import { pnInsertComments, pnViewComments } from '@/services/doctorService'
import useAuthStore from '@/state/useAuthStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

type CommentType = 'self' | 'other'

interface IComment {
  username?: string
  date_created: string
  time: string
  msg: string
  type: CommentType
}

interface IProgressNotesCommentProps {
  onRefresh: number
  account_no: string
  resi_code: string
  trans_no: number
  event_date: string
  dr_status: string
}

const ProgressNotesComment: React.FC<IProgressNotesCommentProps> = ({
  onRefresh,
  account_no,
  resi_code,
  trans_no,
  event_date,
  dr_status,
}) => {
  const [comment, setComment] = useState<string>('')

  const [comments, setComments] = useState<IComment[]>([])

  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const { user } = useAuthStore.getState()

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const getViewComments = async () => {
      const response = await pnViewComments({
        trans_no,
      })
      setComments(response?.data || [])
    }
    scrollToBottom()
    getViewComments()
  }, [onRefresh])

  const handleSubmit = async () => {
    if (!comment.trim()) return

    const response = await pnInsertComments({
      commenter_type: dr_status,
      account_no,
      event_date,
      pn_trans_no: trans_no,
      msg: comment,
      user_created: resi_code,
      username: user?.patientName,
    })
    if (response?.data === true) {
      const now = new Date()
      const newComment: IComment = {
        username: user?.patientName,
        date_created: handleDateTime(
          now,
          DATETIME_FORMAT.FULLMONTHNAME_DATE_YEAR,
        ),
        time: handleDateTime(now, DATETIME_FORMAT.HOUR_12),
        msg: comment.trim(),
        type: 'self',
      }

      setComments(prev => [...prev, newComment])
      setComment('')
    }
  }

  const handleDateTime = (date: Date | string, format: string) => {
    return formatDateTime(new Date(date), format)
  }

  return (
    <div className="w-full mx-auto flex flex-col h-[500px]">
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col-reverse gap-6">
        <div ref={messagesEndRef} />
        {[...comments].reverse().map((c, idx) => (
          <div
            key={idx}
            className={clsx('flex flex-col', {
              'items-end':
                c.type === 'self' || c.username === user?.patientName,
              'items-start':
                c.type !== 'self' || c.username !== user?.patientName,
            })}>
            <div className="text-[10px] text-gray-500 font-medium uppercase mb-1">
              {c.username} |{' '}
              {handleDateTime(
                c.date_created,
                DATETIME_FORMAT.FULLMONTHNAME_DATE_YEAR,
              )}{' '}
              | {handleDateTime(c.date_created, DATETIME_FORMAT.HOUR_12)}
            </div>
            <div
              className={clsx(
                'rounded-lg px-3 py-2 text-sm leading-snug max-w-3/4',
                {
                  'bg-green-100 text-gray-800':
                    c.type === 'self' || c.username === user?.patientName,
                  'bg-gray-200 text-gray-900':
                    c.type !== 'self' || c.username !== user?.patientName,
                },
              )}>
              {c.msg}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 flex items-center gap-2">
        <input
          type="text"
          placeholder="Type Here"
          className="flex-1 px-4 py-2 border text-sm focus:outline-none"
          value={comment}
          onChange={e => setComment(e.target.value)}
          maxLength={250}
        />
        <Button
          variant="default"
          size="sm"
          className="px-6 py-2 text-sm flex items-center gap-1"
          onClick={handleSubmit}>
          <span className="mt-[1px]">↑</span> Comment
        </Button>
      </div>
    </div>
  )
}

export default ProgressNotesComment
