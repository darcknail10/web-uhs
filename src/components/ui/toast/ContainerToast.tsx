import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { Colors } from '@/fixtures/colors'

import { Button } from '../button'

const ContainerToast = ({
  text,
  subText,
  toastType,
  icon,
  hasCloseButton,
  duration,
  style,
  show,
  onClose,
}: IContainerToastProps) => {
  const getBackground = (toastType: string) => {
    if (toastType === 'success') return Colors.success
    if (toastType === 'error') return Colors.error
    return Colors.bgLight1
  }

  const getIcon = (icon?: string) => (
    <div className="flex items-center justify-center">
      {icon === 'warning' && (
        <CircleAlert fill={Colors.error} className="text-white" />
      )}
      {icon === 'check' && (
        <CircleCheck fill={Colors.success} className="text-white" />
      )}
    </div>
  )

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [show, duration, onClose])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="p-2 flex items-center justify-between w-full rounded shadow-lg"
          style={{
            background: getBackground(toastType),
            color: Colors.bgLight1,
            position: 'absolute',
            zIndex: 100,
            ...style,
          }}>
          {getIcon(icon)}
          <div className="ml-2 flex flex-col flex-1 overflow-hidden">
            <p className="font-extrabold text-sm">{text}</p>
            {subText && <p className="text-xs truncate">{subText}</p>}
          </div>
          {hasCloseButton && (
            <Button variant="plain" className="w-[30px] ml-2" onClick={onClose}>
              <X color={Colors.bgLight1} />
            </Button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ContainerToast
