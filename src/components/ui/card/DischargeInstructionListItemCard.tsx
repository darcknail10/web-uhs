/*
 * Created Date: July 18th 2025, 5:14:45 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 1:56:08 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import { Loader2 } from 'lucide-react'
import InfoList from '@/components/layouts/inpatient/InfoList'
import { Card, CardContent } from '@/components/ui/card'
import LetterIcon from '@/components/ui/custom/LetterIcon'
import DischargeInstructionDownloadModal from '@/components/ui/modal/DischargeInstructionDownloadModal'
import ErrorHandlingModal from '@/components/ui/modal/ErrorHandlingModal'
import { ERROR_HANDLING_HEADER } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import RoomIcon from '@/public/icons/doki/room.svg'
import PatientIcon from '@/public/icons/patient.svg'
import { getInPatientDischargeInstructionPDFFile } from '@/services/inpatientService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

interface IDischargeInstructionListItemCardProps {
  onApprovedOrRevoked?: () => void
  patient_no: string
  account_no: string
  name: string
  room_no: string
  date_admitted: string
  ap_dr_code: string
  ds_approve_by: string | null
  ds_approve_name: string | null
  ds_approve_date: string | null
  resi_dr_code: string | null
  resi_ds_approved_by: string | null
  resi_ds_aapprove_name: string | null
  resi_ds_approve_date: string
  ds_status: string
}

const DischargeInstructionListItemCard: React.FC<
  IDischargeInstructionListItemCardProps
> = ({
  onApprovedOrRevoked,
  name,
  date_admitted,
  room_no,
  patient_no,
  account_no,
  ds_status,
  resi_dr_code,
}: IDischargeInstructionListItemCardProps): ReactNode => {
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [isOpenPDFErrorModal, setIsOpenPDFErrorModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] = useState<string | Blob | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const [lastName, givenName] = name?.toLowerCase().split(',') ?? ['', '']

  const isValidDate = (value: unknown): boolean => {
    return (
      typeof value === 'string' &&
      value.trim() !== '' &&
      !isNaN(new Date(value).getTime())
    )
  }

  const infoList: InfoListItemType[] = [
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: isValidDate(date_admitted)
        ? `Admitted: ${formatDateTime(
            new Date(date_admitted),
            DATETIME_FORMAT.SHORTMONTHNAME_DATE_YEAR_HH_MM,
          )}`
        : 'Admitted: -',
    },
    {
      icon: <Image src={RoomIcon} alt="" />,
      description: `Room No. ${room_no}`,
    },
    {
      icon: <Image src={PatientIcon} alt="" />,
      description: `Patient No.: ${patient_no}`,
    },
    {
      icon: <Image src={PatientIcon} alt="" />,
      description: `Account No.: ${account_no}`,
    },
  ]

  const handleClick = async () => {
    setIsLoading(true)
    setIsOpenDownloadModal(true)
    try {
      const response: DischargeInstructionPdfFileResponseType =
        await getInPatientDischargeInstructionPDFFile(
          constants.MODE,
          account_no,
          patient_no,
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
        'Get Discharged Instruction View Files error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Card onClick={() => !isLoading && handleClick()} className="relative">
        <CardContent className="flex items-center gap-4 py-4">
          <div className="w-8">
            <LetterIcon letter={lastName.charAt(0)} />
          </div>
          <div className="w-full">
            <p className="body-regular border-b border-stroke pb-2">
              <span className="uppercase">{lastName}</span>,{' '}
              <span className="capitalize">{givenName}</span>
            </p>
            <InfoList infoList={infoList} />
          </div>
        </CardContent>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 rounded-2xl">
            <Loader2 className="animate-spin" />
          </div>
        )}
      </Card>
      <DischargeInstructionDownloadModal
        onOpenChange={() => {
          setModalDataView(null)
          setIsOpenDownloadModal(false)
        }}
        onApproveOrRevoke={() => {
          if (onApprovedOrRevoked) onApprovedOrRevoked?.()
        }}
        title="Discharge Instruction"
        accountNo={account_no}
        status={ds_status ?? ''}
        resiCode={resi_dr_code ?? ''}
        imagePreview={modalDataView}
        imageHeight={550}
        imageWidth={870}
        open={isOpenDownloadModal}
        forApproval={true}
      />
      <ErrorHandlingModal
        open={isOpenPDFErrorModal}
        onOpenChange={setIsOpenPDFErrorModal}
        onConfirmClick={() => {
          setIsOpenDownloadModal(false)
          setIsOpenPDFErrorModal(false)
        }}
        {...ERROR_HANDLING_HEADER.PDF}
      />
    </>
  )
}

export default DischargeInstructionListItemCard
