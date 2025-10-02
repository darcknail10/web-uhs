/*
 * Created Date: February 28th 2025, 2:12:15 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import CHiLogo from '@/public/images/faq/faq-button.png'

const FloatingFAQButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Button */}
      <Button
        variant="plain"
        size="lg"
        className="fixed bottom-12 right-6 rounded-full p-4 z-[100]"
        onClick={() => setIsOpen(!isOpen)}>
        <Image src={CHiLogo} alt="Chi Logo" width={110} height={110} />
      </Button>
      {/* Floating Window */}
      {isOpen && (
        <div
          className={cn(
            'fixed bottom-[110px] right-[100px] w-[400px] h-[600px] bg-white shadow-lg rounded-lg border border-gray-200',
            'transition-opacity duration-200 animate-fade-in z-[100] overflow-hidden',
          )}>
          <div className="relative bg-white rounded-lg shadow-lg w-full">
            {/* Close Button */}
            <Button
              variant="plain"
              size="icon"
              className="absolute right-2 top-2 rounded-full"
              onClick={() => setIsOpen(false)}>
              <X strokeWidth={3} />
            </Button>
            {/* Iframe Container */}
            <iframe
              src="https://jenai.azurewebsites.net/"
              width="400"
              height="600"></iframe>
          </div>
        </div>
      )}
    </>
  )
}

export default FloatingFAQButton
