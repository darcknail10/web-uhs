/*
 * Created Date: July 11th 2025, 3:41:38 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 29th 2025, 8:01:42 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import InfoList from '@/components/layouts/inpatient/InfoList'
import { Card, CardContent } from '@/components/ui/card'
import LetterIcon from '@/components/ui/custom/LetterIcon'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import MedicalAbstractModal from '@/components/ui/modal/MedicalAbstractModal'
import ReturnRevisionModal from '@/components/ui/modal/ReturnRevisionModal'
import RevisionNoteHistoryModal from '@/components/ui/modal/RevisionNoteHistoryModal'
import { DOCTOR_SIDEBAR_OPTION, ERROR_HANDLING_HEADER } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import RoomIcon from '@/public/icons/doki/room.svg'
import PatientIcon from '@/public/icons/patient.svg'
import {
  getRetrieveRevisionRemarksList,
  medicalAbstractStatus,
  viewMedicalAbstractPDF,
} from '@/services/dokiService'
import useAuthStore from '@/state/useAuthStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

import ErrorHandlingModal from '../modal/ErrorHandlingModal'

type ErrorConfig =
  (typeof ERROR_HANDLING_HEADER)[keyof typeof ERROR_HANDLING_HEADER]

const MedicalAbstractListItemCard: React.FC<MedicalAbstractDataType> = ({
  name,
  date_admitted,
  room_no,
  patient_no,
  account_no,
  ctr,
  abstract_status,
  ap_dr_code,
  resi_abstract_approved_by,
}: MedicalAbstractDataType): ReactNode => {
  const [lastName, givenName] = name.toLowerCase().split(',')

  const [isMedicalAbstractOpen, setMedicalAbstractOpen] =
    useState<boolean>(false)
  const [isReturnRevisionOpen, setIsReturnRevisionOpen] =
    useState<boolean>(false)
  const [isRevisionHistoryOpen, setIsRevisionHistoryOpen] =
    useState<boolean>(false)
  const [revisionHistory, setRevisionHistory] = useState<
    RevisionNoteHistoryType[]
  >([])
  const [isConfirmModalApprove, setIsConfirmModalApprove] =
    useState<boolean>(false)
  const [isConfirmModalRevoke, setIsConfirmModalRevoke] =
    useState<boolean>(false)
  const [isOpenErrorModal, setIsOpenErrorModal] = useState<boolean>(false)
  const [pdfView, setPdfView] = useState<string | Blob | null>(null)
  const [errorModalConfig, setErrorModalConfig] = useState<ErrorConfig | null>(
    null,
  )

  const { user } = useAuthStore.getState()

  const infoList: InfoListItemType[] = [
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Date Admitted: ${formatDateTime(new Date(date_admitted), DATETIME_FORMAT.SHORTMONTHNAME_DATE_YEAR_HH_MM)}`,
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
    try {
      const response: ViewMedicalAbstractPDFResponseType =
        await viewMedicalAbstractPDF(account_no, constants.MODE, ctr)
      if (response.isOK && response?.data) {
        setMedicalAbstractOpen(true)
        setPdfView(response.data)
      } else {
        setErrorModalConfig(ERROR_HANDLING_HEADER.PDF)
        setIsOpenErrorModal(true)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Medical Abstract View error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  const handleApprove = () => {
    setIsConfirmModalApprove(true)
  }

  const handleOnConfirmApprove = async () => {
    const resp = await medicalAbstractStatus({
      account_no,
      abstract_approve_by: ap_dr_code,
      abstract_approve_by_name: user?.patientName,
      doki_signature: null,
      is_approve: true,
      abstract_status,
      ap_dr_code,
    })
    if (resp.data === true) {
      setIsConfirmModalApprove(false)
      window.location.reload()
    }
  }

  const handleRevoke = () => {
    setIsConfirmModalRevoke(true)
  }

  const handleOnConfirmRevoke = async () => {
    const resp = await medicalAbstractStatus({
      account_no,
      abstract_approve_by: ap_dr_code,
      abstract_approve_by_name: user?.patientName,
      doki_signature: null,
      is_approve: false,
      abstract_status,
      ap_dr_code,
    })
    if (resp.data === true) {
      setIsConfirmModalRevoke(false)
      window.location.reload()
    }
  }

  const handleReturnForRevision = () => {
    setIsReturnRevisionOpen(true)
  }

  const handleViewHistory = async () => {
    try {
      const response = await getRetrieveRevisionRemarksList(account_no)

      if (response.is_ok) {
        setRevisionHistory(Array.isArray(response.data) ? response.data : [])
        setIsRevisionHistoryOpen(true)
      } else {
        setErrorModalConfig(ERROR_HANDLING_HEADER.REVISION_NOTE)
        setIsOpenErrorModal(true)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Revision Notes History error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  return (
    <>
      <Card onClick={handleClick}>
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
      </Card>
      <MedicalAbstractModal
        onOpenChange={() => {
          setMedicalAbstractOpen(false)
        }}
        title={'Medical Abstract'}
        imagePreview={pdfView}
        open={isMedicalAbstractOpen}
        onClick={abstract_status == 'F' ? handleApprove : handleRevoke}
        onClickReturnForRevision={() => {
          handleReturnForRevision()
        }}
        onClickViewHistory={handleViewHistory}
        maStatus={abstract_status}
      />
      <ReturnRevisionModal
        onOpenChange={() => {
          setIsReturnRevisionOpen(false)
        }}
        title="Return for Revision"
        module={DOCTOR_SIDEBAR_OPTION.MEDICAL_ABSTRACT}
        accountNo={account_no}
        drCode={ap_dr_code}
        resiCode={resi_abstract_approved_by}
        open={isReturnRevisionOpen}
      />
      <RevisionNoteHistoryModal
        onOpenChange={() => {
          setIsRevisionHistoryOpen(false)
        }}
        title="Revision Note History"
        data={revisionHistory}
        open={isRevisionHistoryOpen}
      />
      <ConfirmationModal
        confirmMessage={'Approve Medical Abstract?'}
        onYesMessage={'Yes, Approve'}
        onNoMessage={'Cancel'}
        classNameConfirmText="h5-bold"
        open={isConfirmModalApprove}
        onOpenChange={setIsConfirmModalApprove}
        onYes={() => {
          handleOnConfirmApprove()
        }}
        onNo={() => setIsConfirmModalApprove(false)}
      />
      <ConfirmationModal
        confirmMessage={'Revoke Medical Abstract?'}
        onYesMessage={'Confirm'}
        onNoMessage={'Cancel'}
        classNameConfirmText="h5-bold"
        open={isConfirmModalRevoke}
        onOpenChange={setIsConfirmModalRevoke}
        onYes={() => {
          handleOnConfirmRevoke()
        }}
        onNo={() => setIsConfirmModalRevoke(false)}
      />
      {errorModalConfig && (
        <ErrorHandlingModal
          open={isOpenErrorModal}
          onOpenChange={setIsOpenErrorModal}
          onConfirmClick={() => setIsOpenErrorModal(false)}
          header={errorModalConfig.header}
          text={errorModalConfig.text}
        />
      )}
    </>
  )
}

export default MedicalAbstractListItemCard
