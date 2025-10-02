/*
 * Created Date: April 14th 2025, 1:01:00 pm
 * Author: Joshua Ramos (jramos@yondu.com)
 * Last Modified: June 3rd 2025, 4:21:55 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import {
  FILE_EXTENSION_MIME_MAP,
  FILE_EXTENSIONS,
  IMAGE_EXTENSION_MIME_MAP,
  IMAGE_EXTENSIONS,
} from './fixtures'

export const getFileType = (name: string) => {
  if (!name) {
    return ''
  }

  const fileName = name.split('.') ?? []
  const fileExtension = fileName.length ? fileName[fileName.length - 1] : ''
  return 'image/' + fileExtension
}

export const separateAllowedFormats = (
  formats: string,
): AllowedFormatsState => {
  const extensions: AllowedFormatsState['extensions'] = []
  const mimeTypes: AllowedFormatsState['mimeTypes'] = []

  formats.split(',').forEach(format => {
    format = format.trim()

    const isImage: boolean = IMAGE_EXTENSIONS.includes(
      format as FileUploadMediaExtensionType,
    )
    const isFile: boolean = FILE_EXTENSIONS.includes(
      format as FileUploadFileExtensionType,
    )

    if (isImage) {
      const ext: FileUploadMediaExtensionType =
        format as FileUploadMediaExtensionType
      const mime: string = IMAGE_EXTENSION_MIME_MAP[ext]
      extensions.push(ext)
      if (!mimeTypes.includes(mime as FileUploadMediaMimeType)) {
        mimeTypes.push(mime as FileUploadMediaMimeType)
      }
    }

    if (isFile) {
      const ext: FileUploadFileExtensionType =
        format as FileUploadFileExtensionType
      const mime: string = FILE_EXTENSION_MIME_MAP[ext]
      extensions.push(ext)
      if (!mimeTypes.includes(mime as FileUploadFileMimeType)) {
        mimeTypes.push(mime as FileUploadFileMimeType)
      }
    }
  })

  return {
    extensions,
    mimeTypes,
  }
}
