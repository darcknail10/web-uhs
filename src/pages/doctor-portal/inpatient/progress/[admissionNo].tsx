/*
 * Created Date: July 3rd 2025, 2:05:02 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 27th 2025, 12:03:00 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { differenceInDays } from 'date-fns'
import ContentContainer from '@/components/layouts/ContentContainer'
import InPatientDetailsCard from '@/components/ui/card/InPatientDetailsCard'
import NoDataAvailableCard from '@/components/ui/card/NoDataAvailableCard'
import ProgressNotesDayCard from '@/components/ui/card/ProgressNotesDayCard'
import SkeletonDokiInPatientProgressLayout from '@/components/ui/loader/SkeletonDokiInPatientProgressLayout'
import {
  getInpatientPatientDetails,
  getInPatientProgressNotesPerAdmission,
} from '@/services/inpatientService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

const InpatientProgressNotesPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const admissionNo: string = router.query.admissionNo as string

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [inpatientInfo, setInpatientInfo] = useState<InPatientDataType | null>()
  const [progressNotes, setProgressNotes] = useState<ProgressNotesDataType[]>(
    [],
  )
  const [doctorStatusCode, setDoctorStatusCode] = useState<string>('')

  useEffect(() => {
    if (!router.isReady || !admissionNo) {
      return
    }

    const fetchData = async () => {
      const inpatientInfoResponse: InpatientPatientDetailsResponseType =
        await getInpatientPatientDetails(admissionNo)
      const progressNoteResponse: GetProgressNotesPerAdmissionResponse =
        await getInPatientProgressNotesPerAdmission(admissionNo)

      setInpatientInfo(inpatientInfoResponse.data)
      setProgressNotes(progressNoteResponse.data)
      setDoctorStatusCode(inpatientInfoResponse.data?.doctor_status_code || '')

      setIsLoading(false)
    }

    fetchData()
  }, [router.isReady, admissionNo])

  if (isLoading || !inpatientInfo) {
    return (
      <ContentContainer
        title="Progress Notes"
        hasTitleButton={false}
        contentClassName="!bg-transparent !px-0">
        <SkeletonDokiInPatientProgressLayout />
      </ContentContainer>
    )
  }

  const admissionDate: Date = new Date(
    formatDateTime(
      new Date(inpatientInfo.admission_date),
      DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
    ),
  )

  return (
    <ContentContainer title="Progress Notes" hasTitleButton={false}>
      <div className="flex gap-5">
        <div className="w-2/5">
          <InPatientDetailsCard {...inpatientInfo} isCardCollapsed={false} />
        </div>
        <div className="patient-column-container">
          {progressNotes.length > 0 ? (
            progressNotes.map((item: ProgressNotesDataType) => (
              <ProgressNotesDayCard
                key={item.event_date}
                admissionNo={admissionNo}
                dayNumber={differenceInDays(
                  new Date(item.event_date),
                  admissionDate,
                )}
                date={item.event_date}
                notes={item.resi_notes}
                doctorStatusCode={doctorStatusCode}
              />
            ))
          ) : (
            <NoDataAvailableCard />
          )}
        </div>
      </div>
    </ContentContainer>
  )
}

export default InpatientProgressNotesPage
