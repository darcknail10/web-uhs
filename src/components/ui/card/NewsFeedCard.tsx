/*
 * Created Date: July 23rd 2025, 10:03:25 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 1:32:55 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { ERROR_HANDLING_HEADER } from '@/fixtures/doki'
import { normalizeImagePath } from '@/utils/stringHelper'

import ErrorHandlingModal from '../modal/ErrorHandlingModal'
import NewsFeedModal from '../modal/NewsFeedModal'

interface INewsFeedCardProps {
  title: string
  image_url: string
  short_description: string
  long_description: string
}

const NewsFeedCard: React.FC<INewsFeedCardProps> = ({
  title,
  image_url,
  short_description,
  long_description,
}: INewsFeedCardProps): ReactNode => {
  const [hasError, setHasError] = useState<boolean>(false)
  const [isOpenViewModal, setIsOpenViewModal] = useState<boolean>(false)
  const [isOpenPDFErrorModal, setIsOpenPDFErrorModal] = useState<boolean>(false)
  const normalizedSrc = normalizeImagePath(image_url)

  const handleClickNewsFeedImage = () => {
    if (hasError) {
      setIsOpenPDFErrorModal(true)
      return
    }
    setIsOpenViewModal(true)
  }

  return (
    <>
      <Card onClick={handleClickNewsFeedImage}>
        <CardContent className="flex flex-col items-center">
          <div className="flex h-full w-full flex-col justify-between gap-4">
            {normalizedSrc ? (
              <div className="newsfeed-card">
                <Image
                  src={normalizedSrc}
                  alt="Image"
                  width={600}
                  height={400}
                  className="object-cover object-center"
                  onError={() => setHasError(true)}
                />
              </div>
            ) : (
              <div className="newsfeed-card text-textTertiary ">
                No image available
              </div>
            )}
            <p className="text-textSecondary font-extrabold">{title}</p>
          </div>
          <div className="w-full self-start">
            <hr className="my-2 border-t border-border" />
            <div
              className="
                text-xs text-textTertiary
                [&_*]:text-xs [&_*]:text-textTertiary
                [&_*]:font-normal
                [&_h1]:!font-normal [&_h2]:!font-normal [&_h3]:!font-normal
                [&_h4]:!font-normal [&_h5]:!font-normal [&_h6]:!font-normal
                [&_ul]:list-none [&_ul]:pl-0 [&_li]:pl-0
              "
              dangerouslySetInnerHTML={{ __html: short_description }}
            />
          </div>
        </CardContent>
      </Card>
      <NewsFeedModal
        onOpenChange={() => {
          setIsOpenViewModal(false)
        }}
        title={title}
        note={long_description}
        imagePreview={normalizedSrc}
        imageHeight={200}
        imageWidth={880}
        open={isOpenViewModal}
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

export default NewsFeedCard
