/*
 * Created Date: July 4th 2025, 9:35:06 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 9:25:01 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DetailsCard from '@/components/ui/card/DetailsCard'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import ProgressNotesCard from '@/components/ui/card/ProgressNotesCard'
import SkeletonDokiInPatientProgressLayout from '@/components/ui/loader/SkeletonDokiInPatientProgressLayout'
import {
  getInpatientPatientDetails,
  getInpatientProgressNotePerDay,
  getInpatientProgressNotePerDaySummary,
} from '@/services/inpatientService'
import useAuthStore from '@/state/useAuthStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'
import { sortListByKey } from '@/utils/listHelper'

const ProgressNotesPerDay: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const accountNo: string = router.query.accountNo as string
  const eventDate: string = router.query.eventDate as string
  const user: UserType | null = useAuthStore(state => state.user)
  const currentDoctorCode: string = user?.doctorCode || ''

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [inpatientInfo, setInpatientInfo] = useState<InPatientDataType | null>()
  const [notesPerDayInfo, setNotesPerDayInfo] = useState<
    ProgressNotesPerDayDataType[]
  >([])
  const [summary, setSummary] = useState<string>('')

  useEffect(() => {
    if (!router.isReady || !accountNo || !eventDate) {
      return
    }

    const fetchData = async () => {
      const params: ProgressNotesPerDayRequestType = {
        account_no: accountNo,
        event_date: eventDate,
      }

      const inpatientInfoResponse: InpatientPatientDetailsResponseType =
        await getInpatientPatientDetails(accountNo)
      const notesPerDayInfoResponse: GetProgressNotesPerDayResponseType =
        await getInpatientProgressNotePerDay(params)
      const summaryResponse: GetProgressNotesPerDaySummaryResponseType =
        await getInpatientProgressNotePerDaySummary(params)

      setInpatientInfo(inpatientInfoResponse.data)
      setNotesPerDayInfo(notesPerDayInfoResponse.data)
      setSummary(summaryResponse?.data?.summary || '-')

      setIsLoading(false)
    }

    fetchData()
  }, [router.isReady, accountNo, eventDate])

  if (isLoading || !inpatientInfo || !eventDate) {
    return (
      <ContentContainer
        title="Progress Notes"
        hasTitleButton={false}
        contentClassName="!bg-transparent !px-0">
        <SkeletonDokiInPatientProgressLayout />
      </ContentContainer>
    )
  }

  const getShowProgressNotesButton = (
    doctorCode: string,
    isApproved: number,
  ): ShowProgressNotesButtonType => {
    if (doctorCode !== currentDoctorCode) {
      return 'none'
    }

    if (Number(isApproved)) {
      return 'revoke'
    }

    return 'approve'
  }

  const headerTitle: string = `Progress Notes | ${formatDateTime(new Date(eventDate), DATETIME_FORMAT.MONTH_DAY_YEAR)}`

  const groupNotesPerDay: Partial<
    Record<string, ProgressNotesPerDayDataType[]>
  > = Object.groupBy(notesPerDayInfo, ({ event_date }) => event_date)

  const byDateArray: GroupedProgressNotesByDateType[] = []
  for (const [key, value] of Object.entries(groupNotesPerDay)) {
    byDateArray.push({ date: key, data: value ? [...value] : [] })
  }

  const sortByDate: GroupedProgressNotesByDateType[] = sortListByKey(
    byDateArray,
    'date',
    'desc',
  )

  return (
    <ContentContainer title={headerTitle} hasTitleButton={false}>
      <div className="flex gap-5">
        <div className="w-2/5">
          <InPatientDetailsCard {...inpatientInfo} isCardCollapsed={false} />
        </div>
        <div className="patient-column-container">
          <DetailsCard title="Summary" description={summary} />
          {sortByDate.map((item: GroupedProgressNotesByDateType) => (
            <div key={item.date} className="flex flex-col gap-3">
              <h6 className="h6-semibold text-secondary py-2">{item.date}</h6>
              {item.data.map((item: ProgressNotesPerDayDataType) => (
                <ProgressNotesCard
                  key={item.trans_no}
                  residentName={item.username}
                  createdDate={item.date_created}
                  soap={item.soap[0].notes}
                  showButton={getShowProgressNotesButton(
                    item.dr_code,
                    item.is_approve,
                  )}
                  trans_no={item.trans_no}
                  account_no={item.account_no}
                  event_date={item.event_date}
                  event_time={item.event_time}
                  resi_code={item.user_created}
                  dr_status={inpatientInfo?.doctor_status_code}
                  prog_notes_date_approved={item.prog_notes_date_approved}
                  ap_prog_notes_date_approved={item.ap_prog_notes_date_approved}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </ContentContainer>
  )
}

export default ProgressNotesPerDay
