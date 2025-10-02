/*
 * Created Date: July 3rd 2025, 2:46:20 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 27th 2025, 10:58:25 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ProgressNotesResidentsContainer from '@/components/layouts/inpatient/ProgessNotesResidentsContainer'
import ProgressNotesCardHeader from '@/components/layouts/inpatient/ProgressNotesCardHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { DOCTOR_PORTAL_URL, DOCTOR_STATUS_CODE } from '@/fixtures/doki'
import useAuthStore from '@/state/useAuthStore'

interface IProgressNotesDayCardProps {
  admissionNo: string
  dayNumber: number
  date: string
  notes: ResiNotesType[]
  doctorStatusCode: string
}

const ProgressNotesDayCard: React.FC<IProgressNotesDayCardProps> = ({
  dayNumber,
  date,
  notes,
  admissionNo,
  doctorStatusCode,
}: IProgressNotesDayCardProps): ReactNode => {
  const router: NextRouter = useRouter()
  const user: UserType | null = useAuthStore(state => state.user)
  const doctorCode: string = user?.doctorCode || ''

  const handleClick = () => {
    router.push(
      `${DOCTOR_PORTAL_URL.INPATIENT_PROGRESS_NOTES_PER_DAY}/${admissionNo}?eventDate=${date}`,
    )
  }

  const residents: ProgressNotesResidentItem[] = notes.map(
    (item: ResiNotesType) => ({
      name: item.resi_name || item.resi_code,
      hasNotes: item.number_of_notes > 0,
    }),
  )

  // only include notes assigned for review of currently logged-in doctor & check if Doctor is AP or not
  const numberOfApprovedNotes: number = notes
    .filter((item: ResiNotesType) => item.dr_code === doctorCode)
    .reduce(
      (sum, item) =>
        sum +
        (doctorStatusCode === DOCTOR_STATUS_CODE.ATTENDING_PHYSICIAN
          ? item.number_of_ap_approved_notes
          : item.number_of_approved_notes),
      0,
    )
  const totalNumberOfNotes: number = notes
    .filter((item: ResiNotesType) => item.dr_code === doctorCode)
    .reduce((sum, item) => sum + (item.number_of_notes || 0), 0)

  return (
    <Card className="py-4">
      <CardContent className="pb-0">
        <Button
          type="button"
          variant="plain"
          size="default"
          className="w-full p-0"
          onClick={handleClick}>
          <ProgressNotesCardHeader
            dayNumber={dayNumber}
            date={date}
            numberOfApprovedNotes={numberOfApprovedNotes}
            totalNumberOfNotes={totalNumberOfNotes}
          />
        </Button>
        <ProgressNotesResidentsContainer
          onRedirect={handleClick}
          residents={residents}
        />
      </CardContent>
    </Card>
  )
}

export default ProgressNotesDayCard
