/*
 * Created Date: February 26th 2025, 11:11:44 am
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: June 3rd 2025, 11:17:21 am
 * Modified By: Mel Ledesma (msledesma@yondu.com)
 */

import heicConvert from 'heic-convert'
import { HEIC_BRANDS } from '@/utils/fixtures'

export const convertHeicToJpeg = async (file: File): Promise<File> => {
  const buffer = new Uint8Array(
    await file.arrayBuffer(),
  ) as unknown as ArrayBufferLike
  const outputBuffer = await heicConvert({
    buffer,
    format: 'JPEG',
  })
  const blob = new Blob([outputBuffer], { type: 'image/jpeg' })

  const convertedFile = new File(
    [blob],
    file.name.replace(/\.(heic|heif)$/, '.jpg'),
    {
      type: 'image/jpeg',
      lastModified: Date.now(),
    },
  )

  return convertedFile
}

export const isHeicImage = async (imageBlob: Blob): Promise<boolean> => {
  try {
    const buffer = await imageBlob.slice(0, 12).arrayBuffer()
    const bytes = new Uint8Array(buffer)
    const ftyp = String.fromCharCode(...bytes.slice(4, 8))
    const brand = String.fromCharCode(...bytes.slice(8, 12))

    return ftyp === 'ftyp' && HEIC_BRANDS.includes(brand)
  } catch (error) {
    console.error('Error checking if image is HEIC:', error)
    return false
  }
}
