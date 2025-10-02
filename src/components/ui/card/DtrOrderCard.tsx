/*
 * Created Date: February 3rd 2025, 8:34:57 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 13th 2025, 4:10:35 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import DownloadModal from '@/components/ui/modal/DownloadModal'

interface IDtrOrderCardProps {
  dtrFiles: PreviewDataType[]
}

const DtrOrderCard: React.FC<IDtrOrderCardProps> = ({
  dtrFiles,
}: IDtrOrderCardProps): ReactNode => {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState<boolean>(false)
  const [mockedDataModal, setMockedDataModal] = useState<PreviewDataType>({
    title: '',
    imagePreview: '',
    modalTitle: '',
  })

  const onViewDocument = (item: PreviewDataType) => () => {
    setIsDownloadModalOpen(value => !value)
    setMockedDataModal(item)
  }

  const downloadDTROrder = () => {
    const imageUrl = mockedDataModal.imagePreview
    const a = document.createElement('a')
    a.href = typeof imageUrl === 'string' ? imageUrl : ''
    a.download = 'image.jpg'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <>
      <DownloadModal
        onClickDownload={downloadDTROrder}
        onOpenChange={() => setIsDownloadModalOpen(value => !value)}
        title={mockedDataModal?.modalTitle}
        imagePreview={mockedDataModal?.imagePreview}
        imageHeight={500}
        imageWidth={800}
        open={isDownloadModalOpen}
      />
      <Card className="!cursor-default">
        <CardContent className="card-content">
          <div className="flex flex-col gap-3 text-xs">
            <p className="bodysub-regular">DTR Order Form</p>
            <div className="grid grid-cols-2 font-bold text-base text-primary">
              {dtrFiles.map((item: PreviewDataType) => (
                <div
                  className="cursor-pointer"
                  key={item.title}
                  onClick={onViewDocument(item)}>
                  {item.title}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}

export default DtrOrderCard
