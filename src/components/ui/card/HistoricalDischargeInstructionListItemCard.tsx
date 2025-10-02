/*
 * Created Date: July 21st 2025, 11:12:04 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 2:32:13 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import InfoList from '@/components/layouts/inpatient/InfoList'
import { Card, CardContent } from '@/components/ui/card'
import LetterIcon from '@/components/ui/custom/LetterIcon'
import ErrorHandlingModal from '@/components/ui/modal/ErrorHandlingModal'
import HistoricalDischargeInstructionModal from '@/components/ui/modal/HistoricalDischargeInstructionModal'
import { ERROR_HANDLING_HEADER } from '@/fixtures/doki'
import { constants } from '@/lib/constants'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import LinkIcon from '@/public/icons/doki/link.svg'
import PatientIcon from '@/public/icons/patient.svg'
import { getHistoricalDischargeInstructionPDFFile } from '@/services/dischargeInstructionService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const HistoricalDischargeInstructionListItemCard: React.FC<
  HistoricalDischargeInstructionsDataType
> = ({
  patient_no,
  first_name,
  middle_name,
  last_name,
  history,
}: HistoricalDischargeInstructionsDataType): ReactNode => {
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [isOpenPDFErrorModal, setIsOpenPDFErrorModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] = useState<string | Blob | null>(null)
  const [dischargeDate, setDischargedate] = useState<string | null>(null)

  const handleViewHistoricalInstructionPDFFile = async (
    admission_no: string,
    discharged_date: string,
  ) => {
    setIsOpenDownloadModal(true)
    setDischargedate(discharged_date)
    try {
      const response: DischargeInstructionPdfFileResponseType =
        await getHistoricalDischargeInstructionPDFFile(
          constants.MODE,
          admission_no,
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
        'Get Historical Discharge Instructions View Files error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  return (
    <>
      <Card>
        <CardContent className="flex items-center gap-4 py-4">
          <div className="w-8">
            <LetterIcon letter={last_name.charAt(0)} />
          </div>
          <div className="w-full">
            <p className="body-regular border-b border-stroke pb-2">
              <span className="uppercase">{last_name}</span>,{' '}
              <span className="capitalize">{first_name.toLowerCase()}</span>{' '}
              <span className="capitalize">{middle_name.toLowerCase()}</span>
            </p>

            {Array.isArray(history) && history.length > 0 ? (
              history.map((item, index) => {
                const infoList: InfoListItemType[] = [
                  {
                    icon: <Image src={PatientIcon} alt="" />,
                    description: (
                      <span className="flex items-center gap-2">
                        {item.attending_physician}
                        <Image
                          src={LinkIcon}
                          alt="Historical Discharge Instruction PDF file"
                          onClick={() =>
                            handleViewHistoricalInstructionPDFFile(
                              item.admission_no,
                              item.discharged_date,
                            )
                          }
                        />
                      </span>
                    ),
                  },
                  {
                    icon: <Image src={CalendarIcon} alt="" />,
                    description: item.discharged_date
                      ? formatDateTime(
                          new Date(item.discharged_date),
                          DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
                        )
                      : '-',
                  },
                ]

                return (
                  <div key={item.admission_no || index} className="mb-2">
                    <InfoList infoList={infoList} />
                  </div>
                )
              })
            ) : (
              <p className="text-sm text-muted">No historical records</p>
            )}
          </div>
        </CardContent>
      </Card>

      <HistoricalDischargeInstructionModal
        onOpenChange={() => {
          setModalDataView(null)
          setIsOpenDownloadModal(false)
          setDischargedate(null)
        }}
        title="Historical Discharge Instructions"
        lastName={last_name}
        firstName={first_name}
        middleName={middle_name}
        dischargedDate={dischargeDate}
        imagePreview={modalDataView}
        imageHeight={550}
        imageWidth={870}
        open={isOpenDownloadModal}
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

export default HistoricalDischargeInstructionListItemCard
