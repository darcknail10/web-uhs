/*
 * Created Date: May 1st 2025, 12:40:37 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: May 1st 2025, 1:15:40 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import { ALLOWED_FILE_FORMAT } from '@/utils/fixtures'

import FileUpload from '../../forms/FileUploadLayout'

interface IUploadFileSectionProps {
  isRequired: boolean
  handleFileSelected: (files: FileUploadType[]) => void
}

const UploadFileSection: React.FC<IUploadFileSectionProps> = ({
  isRequired,
  handleFileSelected,
}): ReactNode => (
  <div className="flex-1 min-w-[50%] mt-5">
    <FileUpload
      header="Upload file if any"
      subHeader="Prescriptions, Images, Diagnostics, etc.. Only PDF and Image files are supported"
      allowedFormat={ALLOWED_FILE_FORMAT}
      showRequiredComponents={isRequired}
      onFileSelect={handleFileSelected}
      buttonText="Attach File"
      maxFileUpload={5}
    />
  </div>
)

export default UploadFileSection
