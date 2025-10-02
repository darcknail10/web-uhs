/*
 * Created Date: July 2nd 2025, 10:58:08 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 1:55:59 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import DischargeInstructionDownloadModal from '@/components/ui/modal/DischargeInstructionDownloadModal'
import {
  DISCHARGE_INSTRUCTION_MESSAGES,
  ERROR_HANDLING_HEADER,
} from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import LinkIcon from '@/public/icons/doki/link.svg'
import { getInPatientDischargeInstructionPDFFile } from '@/services/inpatientService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'
import { parseAndFormatFullName } from '@/utils/stringHelper'

import ErrorHandlingModal from '../modal/ErrorHandlingModal'

interface IHistoricalDischargeInstructionCardProps {
  title: string
  historicalVisits: InPatientHistoricalDischargeInstructionsType[]
  admissionNo: string
}

const defaultPatientData: InPatientDetailsType = {
  admission_no: '',
  patient_no: '',
  last_name: '',
  first_name: '',
  middle_name: '',
  admission_date: '',
  discharged_date: '',
  room_no: '',
  floor_desc: '',
  admission_status: '',
  site: '',
  dr_code: '',
  doctor_status_code: '',
  doctor_status: '',
  doctor_prof_fee: 0,
  is_vat: '',
  selected_payvenue: '',
  payvenue: '',
  is_posted: false,
  remarks: '',
  dob: '',
  age: 0,
  gender: '',
  for_discharge_date_time: '',
  length_of_stay: '',
}

const HistoricalDischargeInstructionCard: React.FC<
  IHistoricalDischargeInstructionCardProps
> = ({ title, historicalVisits, admissionNo }) => {
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [isOpenPDFErrorModal, setIsOpenPDFErrorModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] = useState<string | Blob | null>(null)
  const [patientData, setPatientData] =
    useState<InPatientDetailsType>(defaultPatientData)

  const handleViewPrescriptionFile = async (
    patient: InPatientHistoricalDischargeInstructionsType,
  ) => {
    setIsOpenDownloadModal(true)

    const {
      firstName = '',
      middleName = '',
      surname = '',
    }: {
      firstName?: string
      middleName?: string
      surname?: string
    } = parseAndFormatFullName(patient.name) || {}

    const convertedPatient: InPatientDetailsType = {
      ...defaultPatientData,
      first_name: firstName,
      middle_name: middleName,
      last_name: surname,
      discharged_date: patient.date_discharged ?? '',
    }
    setPatientData(convertedPatient)

    try {
      const response: DischargeInstructionPdfFileResponseType =
        await getInPatientDischargeInstructionPDFFile(
          constants.MODE,
          patient.account_no,
          patient.patient_no,
        )

      if (response?.data) {
        setModalDataView(response.data)
      } else {
        setIsOpenDownloadModal(false)
        setIsOpenPDFErrorModal(true)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Pharmacy View Files error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  return (
    <>
      <Card className="p-4">
        <CardHeader className="card-header">{title}</CardHeader>
        <CardContent className="px-0 pt-2 pb-0">
          {historicalVisits.length === 0 ? (
            <p>{DISCHARGE_INSTRUCTION_MESSAGES.NO_DISCHARGE_INSTRUCTIONS}</p>
          ) : (
            historicalVisits.map(patient => (
              <div key={patient.account_no} className="mb-2">
                <div className="flex items-center gap-2">
                  <p className="body-regular">{`Dr. ${patient.attending_physician}`}</p>
                  <Image
                    src={LinkIcon}
                    alt="View PDF file"
                    onClick={() => handleViewPrescriptionFile(patient)}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <Image src={CalendarIcon} alt="" />
                  <p className="bodysub-regular text-textTertiary">
                    {formatDateTime(
                      new Date(patient.date_discharged),
                      DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
                    )}
                  </p>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
      <DischargeInstructionDownloadModal
        onOpenChange={() => {
          setModalDataView(null)
          setIsOpenDownloadModal(false)
          setPatientData(defaultPatientData)
        }}
        title={title}
        accountNo={admissionNo}
        patientDetails={patientData}
        imagePreview={modalDataView}
        imageHeight={550}
        imageWidth={870}
        open={isOpenDownloadModal}
        forApproval={false}
        forDIApproval={false}
      />
      <ErrorHandlingModal
        open={isOpenPDFErrorModal}
        onOpenChange={setIsOpenPDFErrorModal}
        onConfirmClick={() => {
          setIsOpenPDFErrorModal(false)
          setIsOpenDownloadModal(false)
        }}
        {...ERROR_HANDLING_HEADER.PDF}
      />
    </>
  )
}

export default HistoricalDischargeInstructionCard
