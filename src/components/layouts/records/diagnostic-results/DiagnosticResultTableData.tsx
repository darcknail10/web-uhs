/*
 * Created Date: July 4th 2025, 8:57:12 am
 * Author: Joshua C. Ramos (jramos@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { useState } from 'react'
import toast from 'react-hot-toast'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import DownloadModal from '@/components/ui/modal/DownloadModal'
import NoMedicalRecords from '@/components/ui/noRecordsFound'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import {
  getCardiologyResult,
  getChemTabularPdf,
  getDiagnosticPdf,
  getNewMedicalMallRadiologyPdf,
} from '@/services/recordsService'
import {} from '@/services/recordsService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { BRANCH, DATETIME_FORMAT, SITE } from '@/utils/fixtures'
import getResultPDF, { getMedicalMallPdf } from '@/utils/pdfUrlGenerator'
import { checkIdAndNameService } from '@/utils/recordsHelperCheck'

interface IPropsTablesResult {
  tableData: DiagnosticsResult[]
  isSearching: boolean
  departmentName: string
  departmentId: string | number
  patientDetails?: InPatientDataType | ERPatientType | null
  viewTabularLabel?: string
  viewLabel?: string
  dateTimeFormat?: string
}

const onErrorToast = () => {
  toast.dismiss()
  toast.error('No approved records found for this patient', {
    duration: 1500,
    position: 'bottom-left',
  })
}

export const DiagnosticResultTableData = ({
  tableData,
  isSearching,
  departmentName,
  departmentId,
  patientDetails,
  viewTabularLabel = 'View Tabular',
  viewLabel = 'View',
  dateTimeFormat = DATETIME_FORMAT.FULLMONTHNAME_DATE_YEAR,
}: IPropsTablesResult): React.ReactElement | null => {
  const hasTableData = tableData?.length
  const [isOpenDownloadModal, setIsOPenDownloadModal] = useState(false)
  const [viewDatataModal, setViewDataModal] = useState<{
    title: string
    imagePreview: Blob | null
    examDate: string
  }>({
    title: '',
    imagePreview: null,
    examDate: '',
  })

  const onViewTabular = (params: DiagnosticsResult) => async () => {
    setIsOPenDownloadModal(true)
    const response = await getChemTabularPdf({
      requestNo: params.Request_No,
      patientNo: params.Patient_No,
      accountNo: params.Account_No,
      site: params.site,
    })

    if (!response) {
      onErrorToast()
      onHandleCloseModal()
      return
    }

    setViewDataModal({
      title: params?.product_name || params?.exam_Description,
      imagePreview: response,
      examDate:
        params?.date_Performed ||
        params?.Date_Performed ||
        params?.Date_Perform ||
        params?.date_Exam ||
        params?.DATE_PERFORM,
    })
  }

  const onView = (params: DiagnosticsResult) => async () => {
    const { isCardio, isRadio } = checkIdAndNameService({
      department: departmentName as string,
      departmentId,
    })
    setIsOPenDownloadModal(true)
    let response: Blob | null = null
    const isMedMall: boolean = [
      SITE[BRANCH.MEDICAL_MALL],
      SITE[BRANCH.MEDICAL_MALL_Z],
    ].includes(params.site || params.SITE)
    const isCPACS = params.dept_code === 'CARDIOLOGY-PACS'

    if (isCardio()) {
      const payload = isCPACS
        ? {
            requestNo: params.account_No || params.Account_No,
            patientNo: params.patient_No || params.Patient_No,
            section: params.dept_description,
            examType: params.examType || params.ExamType,
            examCode: params.examCode,
            examNo: params.examCode,
            testId: params.account_No || params.Account_No,
            site: params.site,
            deptCode: params.dept_code,
            isCPACS,
          }
        : {
            requestNo: params.request_No || params.Request_No,
            patientNo: params.patient_No || params.Patient_No,
            section: params?.product_name,
            examType: params.examType || params.ExamType,
            examCode: params.exam_Code || params.ExamCode,
            testId: params?.product_name,
            site: params.site,
            examNo: params.exam_Code || params.ExamCode,
            deptCode: params.dept_code,
            isCPACS,
          }

      response = await getCardiologyResult(payload)
    } else if (isMedMall) {
      if (isRadio()) {
        response = await getNewMedicalMallRadiologyPdf({
          requestNo: params.request_No || params.Request_No,
          patientNo: params.patient_No || params.Patient_No,
          section: params.exam || params.DEPT_CODE || params.dept_code,
          examType: params.examType || params.ExamType,
          examCode: params.exam_Code || params.ExamCode,
          testId: params.exam_Description || params.dept_description,
          site: params.site,
          examNo: params.exam_No || '',
        })
      } else {
        const path = getMedicalMallPdf(params)
        response = await getDiagnosticPdf({ path: path.iFrameUrl })
      }
    } else {
      const path = getResultPDF(params)
      response = await getDiagnosticPdf({ path: path.iFrameUrl })
    }

    if (!response) {
      onErrorToast()
      onHandleCloseModal()
      return
    }

    setViewDataModal({
      title:
        params?.product_name ||
        params?.PRODUCT_NAME ||
        params?.exam_Description ||
        params?.dept_description ||
        '',
      imagePreview: response,
      examDate:
        params?.date_Performed ||
        params?.Date_Performed ||
        params?.Date_Perform ||
        params?.date_Exam ||
        params?.DATE_PERFORM,
    })
  }

  const onHandleCloseModal = () => {
    setIsOPenDownloadModal(value => !value)
    setViewDataModal({
      title: '',
      imagePreview: null,
      examDate: '',
    })
  }

  if (isSearching && !hasTableData) {
    return <NoSearchResults />
  }

  if (!hasTableData) {
    return (
      <NoMedicalRecords
        title="No Records Available"
        description="There are no records available at the moment. Any new updates will be displayed here."
      />
    )
  }

  return (
    <>
      <DownloadModal
        onOpenChange={onHandleCloseModal}
        title={viewDatataModal?.title}
        imagePreview={viewDatataModal?.imagePreview}
        open={isOpenDownloadModal}
        onClickDownload={() => {
          if (
            !viewDatataModal.imagePreview ||
            typeof viewDatataModal.imagePreview === 'string'
          )
            return
          const fileName = `${viewDatataModal.title} - ${patientDetails?.last_name}, ${patientDetails?.first_name} ${patientDetails?.middle_name}_${formatDateTime(
            new Date(viewDatataModal.examDate),
            DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
          )}.pdf`

          const url = URL.createObjectURL(viewDatataModal.imagePreview)
          const link = document.createElement('a')
          link.href = url
          link.download = fileName
          document.body.appendChild(link)

          link.click()

          URL.revokeObjectURL(url)
          document.body.removeChild(link)
        }}
      />
      {tableData?.map((item, index) => {
        const examDate: string =
          item?.date_Performed ||
          item?.Date_Performed ||
          item?.Date_Perform ||
          item?.date_Exam ||
          item?.DATE_PERFORM

        return (
          <div key={`${index}-tableData`} className="p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-md">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-4 w-[200px] py-2 text-left border-r border-gray-300 font-semibold !text-gray-700">
                      Exam Description
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700">
                      {item?.product_name ||
                        item?.PRODUCT_NAME ||
                        item?.exam_Description}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2 border-t border-r border-gray-300 !text-gray-700">
                      Exam Date
                    </td>
                    <td className="px-4 py-2 border-t border-gray-300">
                      {examDate
                        ? formatDateTime(new Date(examDate), dateTimeFormat)
                        : ''}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-t border-r border-gray-300 !text-gray-700">
                      Section
                    </td>
                    <td className="px-4 py-2 border-t border-gray-300">
                      {item?.dept_description ||
                        item?.examType ||
                        item?.DEPT_DESCRIPTION ||
                        item?.product_name}
                    </td>
                  </tr>
                  <tr>
                    {item.ExamCode == 'CHE' ? (
                      <>
                        <td className="px-4 py-2 border-t border-r border-gray-300 !text-gray-700">
                          Tabular
                        </td>
                        <td
                          onClick={onViewTabular(item)}
                          className="px-4 py-2 border-t border-gray-300 text-primary font-poppins-bold cursor-pointer">
                          {viewTabularLabel}
                        </td>
                      </>
                    ) : null}
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-t border-r border-gray-300 !text-gray-700">
                      Results
                    </td>
                    <td
                      onClick={onView(item)}
                      className="px-4 py-2 border-t border-gray-300 text-primary font-poppins-bold cursor-pointer">
                      {viewLabel}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )
      })}
      <NothingFollows />
    </>
  )
}
