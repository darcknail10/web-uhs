/*
 * Created Date: January 15th 2025, 10:22:23 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactElement } from 'react'

import Webcam from './WebCameraView'

interface IProps {
  onSave: (_image: string) => void
  onSetLoadingDone?: VoidFunctionType
  isWebCameraOpen?: boolean
}

const WebCameraModal = ({
  onSave,
  onSetLoadingDone,
  isWebCameraOpen,
}: IProps): ReactElement | null => {
  if (!isWebCameraOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
      <div className="flex flex-row rounded-lg px-2 py-2 bg-white w-96 z-20">
        <Webcam
          onSave={image => {
            if (onSetLoadingDone) onSetLoadingDone()
            onSave(image)
          }}
        />
      </div>
    </div>
  )
}

export default WebCameraModal
