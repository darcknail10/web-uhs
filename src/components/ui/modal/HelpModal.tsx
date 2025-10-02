import { FC, useEffect, useState } from 'react'
import Image from 'next/image'
// import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'
import ChevronLeftIcon from '@/public/icons/chevron-left.svg'
import ChevronRightIcon from '@/public/icons/chevron-right.svg'
import { getHelpList } from '@/services/dokiService'

// Props type
type HelpModalProps = {
  open: boolean
  onClose: (open: boolean) => void
}

const HelpModal: FC<HelpModalProps> = ({ open, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0)

  const [helpData, setHelpData] = useState<HelpDataType[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const response = await getHelpList()
      if (response.is_ok === true) {
        const resp = response.data
        setHelpData(resp)
      }
    }
    fetchData()
  }, [])

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % helpData.length)
  }

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? helpData.length - 1 : prev - 1))
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent showCloseButton className="max-w-4xl p-0">
        <DialogHeader className="px-3 py-4">
          <div className="flex justify-between mr-4">
            <p className={clsx('h4 font-bold text-textPrimary')}>
              Final Diagnosis &amp; Medical Certificate
            </p>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            {/* Left arrow */}
            <Button variant="plain" onClick={handlePrev}>
              <Image src={ChevronLeftIcon} alt="" />
            </Button>

            {/* Image */}
            <div className="mx-auto">
              <img
                src={helpData[currentIndex]?.image_url}
                alt={`Slide ${currentIndex + 1}`}
                className="max-h-[400px] w-auto rounded-lg border shadow"
              />
            </div>

            {/* Right arrow */}
            <Button variant="plain" onClick={handleNext}>
              <Image src={ChevronRightIcon} alt="" />
            </Button>
          </div>

          {/* Caption */}
          <div className="text-sm border border-dashed rounded-md px-4 py-2 text-gray-700">
            {`${
              helpData.length > 0
                ? currentIndex + 1 + '. ' + helpData[currentIndex]?.description
                : ''
            }`}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center space-x-2 mt-2">
            {helpData.map((_, idx) => (
              <div
                key={idx}
                className={clsx('h-2 rounded-full', {
                  'w-6 dot-slider': currentIndex === idx,
                  'w-2 bg-gray-300': currentIndex !== idx,
                })}
              />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default HelpModal
