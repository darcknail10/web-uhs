/*
 * Created Date: May 21st 2025, 8:52:56 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: May 26th 2025, 9:45:54 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import AppointmentSettingCard from '@/components/ui/card/AppointmentSettingCard'
import MedicalRecordsRequestCard from '@/components/ui/card/MedicalRecordsRequestCard'
import NotesCard from '@/components/ui/card/NotesCard'
import LoadingSpinner from '@/components/ui/custom/LoadingSpinner'
import { getMedicalRecordRequestDetails } from '@/services/recordsService'
import {
  convertMilitaryTimeString,
  dateWithOffset,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  APPOINTMENT_CATEGORY,
  DATETIME_FORMAT,
  TRANSACTION_SERVICE_TYPE,
} from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

const MedicalRecordsDetailsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const serviceRequestId: string = router.query.id as string
  const [appointment, setAppointment] = useState<AppointmentType>()
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecordsOrders[]>()
  const [siteDescription, setSiteDescription] = useState<string>()
  const [siteCode, setSiteCode] = useState<string>()
  const [notes, setNotes] = useState<string>('-')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const parseSchedule = useCallback((schedule: string) => {
    if (!schedule) return { formattedDate: '', formattedTime: '' }

    const scheduleTokens: string[] = schedule.split(' ')
    const from: string = convertMilitaryTimeString(scheduleTokens[1])
    const to: string = convertMilitaryTimeString(scheduleTokens[3])

    return {
      formattedDate: formatDateTime(
        dateWithOffset(new Date(scheduleTokens[0])),
        DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
      ),
      formattedTime: from && to ? `${from} - ${to}` : '',
    }
  }, [])

  useEffect(() => {
    if (!router.isReady || !serviceRequestId) {
      return
    }

    const fetchdata = async () => {
      const response: GetMedicalRecordDetailsResponseType =
        await getMedicalRecordRequestDetails(serviceRequestId)

      if (response.data) {
        const { data } = response
        const locationDescription: string = data.site.description ?? '-'
        const status: string = capitalize(
          data.serviceRequest.serviceRequestStatusDescription ?? '',
        )
        const { formattedDate, formattedTime } = parseSchedule(
          data?.serviceRequest.appointmentDate ?? '',
        )
        setMedicalRecords(data?.serviceRequestMedicalRecords)
        setAppointment({
          id: serviceRequestId,
          title: APPOINTMENT_CATEGORY.MEDICAL_RECORDS,
          serviceType: TRANSACTION_SERVICE_TYPE.MedicalRecords,
          status,
          provider: {
            name: locationDescription,
          },
          date: formattedDate,
          time: formattedTime,
          requestNumber: data.serviceRequest.requestNo,
        })
        setSiteDescription(locationDescription)
        setSiteCode(data.site.siteCode ?? '-')
        setNotes(data.serviceRequest.notes || '-')
      }
      setIsLoading(false)
    }

    fetchdata()
  }, [router.isReady, serviceRequestId])

  return (
    <ContentContainer title="Medical Records" hasTitleButton={false}>
      {!isLoading && appointment ? (
        <div className="transaction-details">
          <AppointmentCard
            {...appointment}
            showButton={false}
            className="col-span-2 hover:border-disabled"
            contentClassName="w-full !cursor-default"
          />
          {medicalRecords && medicalRecords.length > 0 ? (
            medicalRecords.map((request, index) => (
              <MedicalRecordsRequestCard key={index} request={request} />
            ))
          ) : (
            <p>No medical records found.</p>
          )}
          <AppointmentSettingCard
            siteDescription={siteDescription}
            siteCode={siteCode}
          />
          <NotesCard notes={notes} />
        </div>
      ) : (
        <LoadingSpinner />
      )}
    </ContentContainer>
  )
}

export default MedicalRecordsDetailsPage
