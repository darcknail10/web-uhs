/*
 * Created Date: July 15th 2025, 9:58:49 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 1:56:17 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import ErrorHandlingModal from '@/components/ui/modal/ErrorHandlingModal'
import MedicalCertificateConsentModal from '@/components/ui/modal/MedicalCertificateConsentModal'
import MedicalCertificateModal from '@/components/ui/modal/MedicalCertificateModal'
import ReturnRevisionModal from '@/components/ui/modal/ReturnRevisionModal'
import {
  DOCTOR_SIDEBAR_OPTION,
  ERROR_HANDLING_HEADER,
  FINAL_DX_MED_CERT_STATUS,
  PRINT_HEADER_FOOTER,
} from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import { viewApprovedMedicalCertificatePDFFile } from '@/services/finalDxMedCertService'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

interface IPatientCardFooterProps {
  approval_status: string
  discharge_no: string
  admission_no: string
  onSignedAndApproved?: () => void
}

const PatientCardFooter: React.FC<IPatientCardFooterProps> = ({
  approval_status,
  discharge_no,
  admission_no,
  onSignedAndApproved,
}): ReactNode => {
  const [isOpenPDFErrorModal, setIsOpenPDFErrorModal] = useState<boolean>(false)
  const [isReturnRevisionModalOpen, setIsReturnRevisionModalOpen] =
    useState<boolean>(false)
  const [isMedicalCertificateModalOpen, setIsMedicalCertificateModalOpen] =
    useState<boolean>(false)
  const [isConsentModal, setIsConsentModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] = useState<string | Blob | null>(null)
  const [isMedicalCertificateApproved, setIsMedicalCertificateApproved] =
    useState<boolean>(false)
  const [
    isReOpenMedicalCertificateModalFromApproval,
    setIsReOpenMedicalCertificateModalFromApproval,
  ] = useState<boolean>(false)
  const buttonText: string = [
    FINAL_DX_MED_CERT_STATUS.FOR_APPROVAL,
    FINAL_DX_MED_CERT_STATUS.RESI_APPROVED,
  ].includes(approval_status)
    ? 'View and Sign'
    : 'View Approved Medical Certificate'

  const handleClickViewPDFModal = async () => {
    try {
      const response: ViewMedicalCertificatePdfFileResponseType =
        await viewApprovedMedicalCertificatePDFFile(
          constants.MODE,
          admission_no,
          PRINT_HEADER_FOOTER.TRUE,
        )
      if (response.isOK && response?.data) {
        setModalDataView(response.data)
        setIsMedicalCertificateModalOpen(true)
      } else {
        setIsOpenPDFErrorModal(true)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Medical Certifiacte View Files error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  return (
    <>
      <div className="flex flex-row justify-center gap-2">
        {approval_status !== FINAL_DX_MED_CERT_STATUS.FOR_REVISION && (
          <Button
            className={clsx(
              'font-black normal-case rounded-2xl w-full border-2 border-green-900 bg-inherit hover:bg-inherit text-green-900',
            )}
            onClick={handleClickViewPDFModal}>
            {buttonText}
          </Button>
        )}
        {[
          FINAL_DX_MED_CERT_STATUS.FOR_APPROVAL,
          FINAL_DX_MED_CERT_STATUS.RESI_APPROVED,
        ].includes(approval_status) && (
          <Button
            className={clsx(
              'font-black normal-case text-textSecondary rounded-2xl w-full',
              'bg-yellow-400 hover:bg-yellow-400',
            )}
            onClick={() => setIsReturnRevisionModalOpen(true)}>
            Send for Revision
          </Button>
        )}
      </div>
      <ReturnRevisionModal
        onOpenChange={() => {
          setIsReturnRevisionModalOpen(false)
        }}
        title="Send for Revision"
        module={DOCTOR_SIDEBAR_OPTION.FINAL_DX_MED_CERT}
        discharge_no={discharge_no}
        open={isReturnRevisionModalOpen}
      />
      <MedicalCertificateModal
        onOpenChange={() => {
          setModalDataView(null)
          setIsMedicalCertificateModalOpen(false)

          if (onSignedAndApproved) onSignedAndApproved()
        }}
        onSignAndApprove={() => {
          setIsMedicalCertificateModalOpen(false)
          setTimeout(() => setIsConsentModal(true), 100)
        }}
        onOpenRevisionModal={() => {
          setIsMedicalCertificateModalOpen(false)
          setIsReturnRevisionModalOpen(true)
        }}
        title="Medical Certificate"
        status={
          isMedicalCertificateApproved
            ? FINAL_DX_MED_CERT_STATUS.APPROVED
            : approval_status
        }
        reOpenFromApproval={isReOpenMedicalCertificateModalFromApproval}
        admission_no={admission_no}
        discharge_no={discharge_no}
        imagePreview={modalDataView}
        imageHeight={550}
        imageWidth={870}
        open={isMedicalCertificateModalOpen}
      />
      <MedicalCertificateConsentModal
        onOpenChange={() => {
          setIsConsentModal(false)
        }}
        onSuccess={() => {
          setIsConsentModal(false)
          setTimeout(() => {
            setIsMedicalCertificateApproved(true)
            setIsReOpenMedicalCertificateModalFromApproval(true)
            handleClickViewPDFModal()
          }, 100)
        }}
        title="Consent Form"
        admission_no={admission_no}
        discharge_no={discharge_no}
        open={isConsentModal}
      />
      <ErrorHandlingModal
        open={isOpenPDFErrorModal}
        onOpenChange={setIsOpenPDFErrorModal}
        onConfirmClick={() => setIsOpenPDFErrorModal(false)}
        {...ERROR_HANDLING_HEADER.PDF}
      />
    </>
  )
}

export default PatientCardFooter
