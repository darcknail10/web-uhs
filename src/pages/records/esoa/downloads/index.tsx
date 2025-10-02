/*
 * Created Date: January 29th 2025, 3:43:19 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 26th 2025, 6:52:47 pm
 * Modified By: Cathrina Esquejo (cesquejo@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Loader2 } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import PDFViewer from '@/components/ui/pdf-viewer'
import { downloadSoa } from '@/services/soaService'
import useRecordStore from '@/state/useRecordsStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, PAGE_URL } from '@/utils/fixtures'

const DownloadRecords = () => {
  const router: NextRouter = useRouter()
  const soaData = useRecordStore(state => state.recordsSoaView)
  const params = router.query
  const [isLoading, setIsloading] = useState<boolean>(false)
  const [pdfBlob, setPdfBlob] = useState<Blob | null>()

  useEffect(() => {
    if (!soaData.account_No) return

    const fetchApi = async () => {
      setIsloading(true)
      try {
        const response = await downloadSoa({
          accountNo: soaData.account_No,
          accountType: soaData.account_Type,
        })
        setPdfBlob(response)
      } catch (error) {
        console.error('Failed to download SOA:', error)
      } finally {
        setIsloading(false)
      }
    }

    fetchApi()
  }, [soaData.account_No, soaData.account_Type])

  const onNavigateTo = (): void => {
    router.push({
      pathname: PAGE_URL.E_SOA_PAYMENTS,
      query: {
        accountNo: soaData.account_No,
        site: soaData.site,
      },
    })
  }

  const handleDownloadSoa = async () => {
    if (!pdfBlob) return

    const url = URL.createObjectURL(pdfBlob)

    const link = document.createElement('a')
    link.href = url
    link.download = `${params.accountNo}.pdf`
    document.body.appendChild(link)

    link.click()

    URL.revokeObjectURL(url)
    document.body.removeChild(link)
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
      <ContentContainer
        title="eSoa"
        hasTitleButton={false}
        className="content-container"
        contentClassName="p-4 gap-4">
        <div className="flex justify-start text-left">
          <div className="w-5/12">
            <div>Account No.</div>
            <div className="font-poppins-bold">{soaData.account_No}</div>
          </div>
          <div>
            <div>Admission Date:</div>
            <div className="font-poppins-bold">
              {soaData.admission_Date
                ? formatDateTime(
                    new Date(soaData.admission_Date),
                    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                  )
                : ''}
            </div>
          </div>
        </div>
        <div className="w-full relative">
          <div
            onClick={onNavigateTo}
            className="rounded-md w-[150px] h-[100px] absolute z-10 right-32 top-5 cursor-pointer"></div>
          <div className="relative">
            {pdfBlob ? <PDFViewer file={pdfBlob} /> : null}
          </div>
          <div className="flex justify-center">
            <Button
              onClick={handleDownloadSoa}
              className="w-[343px] h-[48px] mt-5 font-bold">
              Download
            </Button>
          </div>
        </div>
      </ContentContainer>
    </main>
  )
}

export default DownloadRecords
