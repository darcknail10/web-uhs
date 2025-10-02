/*
 * Created Date: February 25th 2025, 6:01:26 pm
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: June 20th 2025, 11:49:07 am
 * Modified By: Mel Ledesma (msledesma@yondu.com)
 */
import React, { useState } from 'react'
import Image from 'next/image'
import { Document, Page, pdfjs } from 'react-pdf'
import ZoomIn from '@/public/icons/zoom-in.svg'
import ZoomOut from '@/public/icons/zoom-out.svg'

import 'react-pdf/dist/esm/Page/AnnotationLayer.css'
import 'react-pdf/dist/esm/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`

type PropsType = {
  file: string | Blob
}

const PDFViewer = ({ file }: PropsType): React.ReactNode | null => {
  const [scale, setScale] = useState(1.0)
  const [zoomIcon, setZoomIcon] = useState(ZoomIn)
  const [numPages, setNumPages] = useState<number>(1)

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages)
  }

  return (
    <div className="relative">
      <div className="w-100 h-[500px] overflow-auto flex border border-stroke">
        <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
          {Array.from(new Array(numPages), (_, i) => i + 1).map(page => (
            <Page key={`page_${page}`} pageNumber={page} scale={scale} />
          ))}
        </Document>
      </div>
      <div className="absolute flex bottom-6 right-4 w-[60px] h-[60px] bg-grey-500 rounded-md items-center justify-center z-50">
        <Image
          src={zoomIcon}
          alt="zoom-in-icon"
          width={32}
          height={32}
          onClick={() => {
            if (zoomIcon === ZoomIn) {
              setScale(scale + 0.3)
              setZoomIcon(ZoomOut)
            } else {
              setScale(scale - 0.3)
              setZoomIcon(ZoomIn)
            }
          }}
        />
      </div>
    </div>
  )
}

export default PDFViewer
