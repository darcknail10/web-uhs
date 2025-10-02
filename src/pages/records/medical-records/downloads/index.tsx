/*
 * Created Date: January 20th 2025, 11:06:44 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 27th 2025, 4:46:29 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { isEmpty } from 'lodash'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import DownloadModal from '@/components/ui/modal/DownloadModal'
import {
  getAllCompletedMedicalRecordsByAccount,
  getApprovedMedicalInstructionByAccountNo,
  getCompletedRecordsPdf,
  getDischargeInstructionPdf,
  getMedAbstractPdf,
  getMedCertificatePdf,
  getMedicalAbstractByaccountNo,
  getMedicalCertificateByaccountNo,
} from '@/services/recordsService'
import useRecordStore from '@/state/useRecordsStore'
import { MEDICAL_RECORD_ALIAS, MEDICAL_RECORD_OPTIONS } from '@/utils/fixtures'

const modalDefaultValue = {
  title: '',
  imagePreview: '',
  modalTitle: '',
  type: '',
  isActive: false,
  data: {},
}

const MedicalRecords = () => {
  const recordsForView = useRecordStore(state => state.recordsForView)
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [modalItems, setModalItems] = useState<PreviewDataType[]>([])
  const [isLoading, setIsloading] = useState(false)
  const [modalDataView, setModalDataView] =
    useState<PreviewDataType>(modalDefaultValue)

  useEffect(() => {
    const { accountNo, patient_no } = recordsForView || {}

    const modalData: PreviewDataType[] = MEDICAL_RECORD_OPTIONS.map(option => ({
      title: option.label,
      type: option.alias,
      modalTitle: '',
      imagePreview: '',
      isActive: false,
      data: {},
    }))

    setModalItems(modalData)

    if (!Boolean(accountNo) && !Boolean(patient_no)) {
      return
    }

    const fetchMedicalRecords = async (accountNo: string) => {
      setIsloading(true)

      const [
        medicalCertificateCheck,
        medicalAbstractCheck,
        medicalInstructionsCheck,
      ] = await Promise.all([
        getMedicalCertificateByaccountNo({
          accountNo: accountNo,
          patientNo: patient_no,
        }),
        getMedicalAbstractByaccountNo({
          accountNo: accountNo,
          patientNo: patient_no,
        }),
        getApprovedMedicalInstructionByAccountNo({
          accountNo: accountNo,
          patientNo: patient_no,
        }),
      ])

      setModalItems(prevItems =>
        prevItems.map(item => {
          if (item.type === MEDICAL_RECORD_ALIAS.MEDICAL_CERTIFICATE) {
            return {
              ...item,
              isActive: Boolean(medicalCertificateCheck?.admission_No),
              data: {
                ...item.data,
                admissionNo: medicalCertificateCheck?.admission_No || '',
              },
            }
          }
          if (item.type === MEDICAL_RECORD_ALIAS.MEDICAL_ABSTRACT) {
            return {
              ...item,
              isActive:
                Boolean(medicalAbstractCheck?.account_no) &&
                Boolean(medicalAbstractCheck?.ctr),
              data: {
                ...item.data,
                accountNo: medicalAbstractCheck?.account_no || '',
                ctr: medicalAbstractCheck?.ctr || '',
              },
            }
          }
          if (item.type === MEDICAL_RECORD_ALIAS.DISCHARGE_INSTRUCTION) {
            return {
              ...item,
              isActive:
                Boolean(medicalInstructionsCheck?.account_no) &&
                Boolean(medicalInstructionsCheck?.patient_no),
              data: {
                ...item.data,
                accountNo: medicalInstructionsCheck?.account_no || '',
                patientNo: medicalInstructionsCheck?.patient_no || '',
              },
            }
          }
          return item
        }),
      )

      setIsloading(false)
    }

    const fetchAllCompletedMedicalRecords = async (accountNo: string) => {
      setIsloading(true)

      const { data } = await getAllCompletedMedicalRecordsByAccount({
        accountNo: accountNo,
      })

      if (isEmpty(data)) {
        fetchMedicalRecords(accountNo)
      } else {
        data.orders.forEach(item => {
          const option = MEDICAL_RECORD_OPTIONS.find(
            opt => Number(opt.value) === item.medicalRecordType,
          )

          if (option && item.medicalRecordOrderFile.length > 0) {
            setModalItems(prevItems =>
              prevItems.map(prevItem => {
                if (prevItem.type === option.alias) {
                  return {
                    ...prevItem,
                    isActive: true,
                    data: {
                      completedFiles: item.medicalRecordOrderFile.map(
                        file => file.filePath,
                      ),
                    },
                  }
                }
                return prevItem
              }),
            )
          }
        })

        setIsloading(false)
      }
    }

    fetchAllCompletedMedicalRecords(accountNo)
  }, [recordsForView])

  const onViewDocument =
    (item: PreviewDataType, fileIndex: number = 0) =>
    async () => {
      let pdfBlob = null

      if (!item.isActive) {
        return
      }

      if (item?.data?.completedFiles?.length) {
        pdfBlob = await getCompletedRecordsPdf(
          item.data.completedFiles[fileIndex],
        )
      } else if (item.type === 'MC' && item?.data?.admissionNo) {
        pdfBlob = await getMedCertificatePdf({
          accountNo: item?.data?.admissionNo,
        })
      } else if (
        item.type === 'MA' &&
        item?.data?.accountNo &&
        item?.data?.ctr
      ) {
        pdfBlob = await getMedAbstractPdf({
          accountNo: item?.data?.accountNo,
          ctr: item?.data?.ctr,
        })
      } else if (
        item.type === 'DI' &&
        item?.data?.accountNo &&
        item?.data?.patientNo
      ) {
        pdfBlob = await getDischargeInstructionPdf({
          accountNo: item?.data?.accountNo,
          patientNo: item?.data?.patientNo,
        })
      }

      setIsOpenDownloadModal(true)

      if (!pdfBlob) {
        setIsOpenDownloadModal(false)
        return
      }

      setModalDataView({ ...item, imagePreview: pdfBlob || '' })
    }

  if (isLoading) {
    return (
      <div className="self-center mt-4 w-full h-full flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  }

  return (
    <main className="pb-10 pl-15 pr-15">
      <DownloadModal
        onOpenChange={() => {
          setModalDataView(modalDefaultValue)
          setIsOpenDownloadModal(false)
        }}
        title={modalDataView?.title}
        imagePreview={modalDataView?.imagePreview}
        open={isOpenDownloadModal}
      />
      <ContentContainer
        title={`Account No. ${recordsForView.accountNo}`}
        hasTitleButton={false}
        className="content-container"
        contentClassName="p-4 gap-4">
        {modalItems.map(item => (
          <Card key={item.title} className="p-0">
            {item.type === 'OR' || item.type === 'CAP' ? (
              <Accordion type="single" defaultValue="item-0" collapsible>
                <AccordionItem value="item-0">
                  <AccordionTrigger className="p-4" disabled={!item.isActive}>
                    <div className="flex justify-between w-full">
                      <div className="body-regular font-bold text-sm normal-case">
                        {item.title}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-0">
                    {item.data?.completedFiles?.map((file, index) => (
                      <CardContent
                        key={index}
                        onClick={onViewDocument(item, index)}
                        className="p-4 flex justify-between w-full hover:text-black border-t">
                        <div className="text-sm indent-4">{file}</div>
                        <div className="font-bold text-sm text-primary">
                          View
                        </div>
                      </CardContent>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : (
              <CardContent
                onClick={onViewDocument(item)}
                className="p-4 flex justify-between w-full hover:text-black">
                <div className="font-bold text-sm">{item.title}</div>
                <div
                  className={
                    item?.isActive
                      ? 'font-bold text-sm text-primary'
                      : 'font-bold text-sm text-gray-500'
                  }>
                  View
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </ContentContainer>
    </main>
  )
}

export default MedicalRecords
