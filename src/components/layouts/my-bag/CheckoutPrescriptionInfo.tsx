/*
 * Created Date: February 5th 2025, 1:59:32 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useEffect, useState } from 'react'
import { ALLOWED_FILE_FORMAT } from '@/utils/fixtures'

import ContentContainer from '../ContentContainer'
import FileUpload from '../forms/FileUploadLayout'

type CheckoutPrescriptionInfoProps = {
  showRequiredComponents: boolean
  onFileSelect: (_files: PrescriptionFileType[]) => void
}

const CheckoutPrescriptionInfo: FC<CheckoutPrescriptionInfoProps> = ({
  showRequiredComponents,
  onFileSelect,
}) => {
  const [prescriptions, setPrescriptions] = useState<PrescriptionFileType[]>([])

  useEffect(() => {
    onFileSelect(prescriptions)
  }, [prescriptions])

  const handleFileSelected = (files: FileUploadType[]) => {
    setPrescriptions(files)
  }
  return (
    <>
      <ContentContainer
        title=""
        className="max-w-[560px]"
        hasTitleButton={false}
        hasSubtitle={false}
        isBackHidden={true}
        contentClassName="px-6 pt-4 pb-9">
        <FileUpload
          header="Prescriptions"
          subHeader="Prescriptions, Images, Diagnostics, etc.. Only PDF and Image files are supported"
          allowedFormat={ALLOWED_FILE_FORMAT}
          showRequiredComponents={showRequiredComponents}
          onFileSelect={files => handleFileSelected(files)}
          buttonText="Upload prescription"
          maxFileUpload={5}
        />
      </ContentContainer>
    </>
  )
}

export default CheckoutPrescriptionInfo
