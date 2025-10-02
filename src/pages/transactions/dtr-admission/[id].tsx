/*
 * Created Date: February 3rd 2025, 8:10:33 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 27th 2025, 6:17:35 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import AppointmentSettingCard from '@/components/ui/card/AppointmentSettingCard'
import AttendingPhysicianCard from '@/components/ui/card/AttendingPhysicianCard'
import DtrOrderCard from '@/components/ui/card/DtrOrderCard'
import NotesCard from '@/components/ui/card/NotesCard'
import RoomTypeCard from '@/components/ui/card/RoomTypeCard'
import LoadingSpinner from '@/components/ui/custom/LoadingSpinner'
import { getDTRRequestDetails, getPatientDTRData } from '@/services/dtrService'
import useAuthStore from '@/state/useAuthStore'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  DATETIME_FORMAT,
  PAGE_URL,
  TRANSACTION_STATUSES,
} from '@/utils/fixtures'

const serviceRequestDefaultValue: ServiceRequestDataType = {
  serviceRequestId: 0,
  description: '',
  schedule: '',
  siteCode: '',
  requestNo: '',
  posNumber: null,
  status: '',
  serviceType: 0,
  iconUrl: null,
}

const physicianDefaultValue: PhysicianDataType = {
  firstName: '',
  middleName: '',
  lastName: '',
  doctorCode: '',
  specialization: '',
  subSpecialization: '',
  clinics: [],
}

const dtrFilesDefaultValue: PreviewDataType[] = [
  {
    title: '',
    imagePreview: '',
    modalTitle: '',
  },
]

const DtrAdmissionDetailsPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const serviceRequestId: string = router.query.id as string
  const [appointment, setAppointment] = useState<AppointmentType>()
  const [serviceRequest, setServiceRequest] = useState<ServiceRequestDataType>(
    serviceRequestDefaultValue,
  )
  const [physician, setPhysician] = useState<PhysicianDataType>(
    physicianDefaultValue,
  )
  const [siteDescription, setSiteDescription] = useState<string>('')
  const [dtrFiles, setDTRFiles] =
    useState<PreviewDataType[]>(dtrFilesDefaultValue)
  const [roomId, setRoomId] = useState<string | number>('')
  const [roomType, setRoomType] = useState<string>('')
  const [notes, setNotes] = useState<string>('-')
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const fetchDTRRequestDetails = async () => {
    const { user } = useAuthStore.getState()
    const { data: dTRReuqestDetails } = await getDTRRequestDetails({
      serviceRequestId,
    })
    const response: GetDTRDataResponseType = dTRReuqestDetails.data
    const { data: patientAppointmentData } = await getPatientDTRData({
      patientId: user?.patientId || '',
      status: Number(TRANSACTION_STATUSES[response.serviceRequest.status]),
    })
    const schedule = response.serviceRequest.schedule
    let date = ''
    let timeString = ''
    if (schedule) {
      const [parsedDate, parsedTime] = schedule.split(/ (.+)/)
      const [start, end] = parsedTime?.split(' - ') || []

      if (parsedDate) {
        date = formatDateTime(
          new Date(parsedDate),
          DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
        )

        if (start && end) {
          timeString = `${convertMilitaryTimeString(start)} - ${convertMilitaryTimeString(end)}`
        }
      }
    }
    const dtrData: GetPatientAppointmentDataType = patientAppointmentData.find(
      (item: GetPatientAppointmentDataType) =>
        item.serviceRequest.requestNo === response.serviceRequest.requestNo,
    )
    const dtrFiles = dtrData?.dtrFiles

    setServiceRequest(response.serviceRequest)
    setAppointment({
      id: response.serviceRequest.serviceRequestId,
      title: response.serviceRequest.description,
      serviceType: response.serviceRequest.serviceType,
      status: response.serviceRequest.status,
      provider: {
        name: response.siteDesription,
      },
      date,
      time: timeString,
      requestNumber: `Request #${response.serviceRequest?.requestNo.toString()}`,
    })
    setPhysician(response.physician)
    setRoomType(response.roomType)
    setSiteDescription(response.siteDesription)
    setRoomId(dtrData?.dtrAdmission?.roomId.toString())
    setNotes(response.notes || '-')
    setDTRFiles(
      dtrFiles
        ? dtrFiles.map((url: string) => ({
            title: url.split('/').pop()?.split('?')[0] || '',
            imagePreview: url,
            modalTitle: url.split('/').pop()?.split('?')[0] || '',
          }))
        : [],
    )
  }

  useEffect(() => {
    if (!router.isReady) return

    const fetchData = async () => {
      await fetchDTRRequestDetails()
      setIsLoading(false)
    }
    fetchData()
  }, [router.isReady])

  const handleBackAction = () => {
    if (router.query?.from) {
      router.back()
    } else {
      router.replace(PAGE_URL.HOME)
    }
  }

  return (
    <ContentContainer
      title="DTR (Direct to Room) Admission"
      hasTitleButton={false}
      onCustomBackClick={handleBackAction}>
      {!isLoading && appointment ? (
        <div className="transaction-details">
          <AppointmentCard
            {...appointment}
            showButton={false}
            className="col-span-2 hover:border-disabled"
            contentClassName="w-full !cursor-default"
          />
          <AttendingPhysicianCard
            siteDescription={siteDescription}
            physician={physician}
          />
          <RoomTypeCard roomId={roomId} roomType={roomType} />
          <DtrOrderCard dtrFiles={dtrFiles} />
          <AppointmentSettingCard
            siteDescription={siteDescription}
            siteCode={serviceRequest.siteCode}
          />
          <NotesCard notes={notes} />
        </div>
      ) : (
        <LoadingSpinner />
      )}
    </ContentContainer>
  )
}

export default DtrAdmissionDetailsPage
