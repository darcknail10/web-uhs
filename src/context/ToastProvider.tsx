import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
} from 'react'
import { NextRouter, useRouter } from 'next/router'
import { CircleAlert, CircleCheck, CircleX, RotateCcw, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Colors } from '@/fixtures/colors'

interface ToastContextType {
  showToast: (
    text: string,
    subText: string | undefined | null,
    icon?: IconType,
    background?: ToastBackgroundColor,
    actionButton?: ToastActionButton,
    position?: ToastPosition,
    style?: object,
    redirectTo?: () => string | null,
  ) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const router: NextRouter = useRouter()
  const showToast = useCallback(
    (
      text: string,
      subText?: string | undefined | null,
      icon: IconType = 'none',
      background: ToastBackgroundColor = 'default',
      actionButton: ToastActionButton = 'none',
      position: ToastPosition = 'bottom-left',
      style?: object,
      redirectTo?: () => string | null,
    ) => {
      const toastId = `in-app-toast-${Math.random()}`

      const getIcon = (icon?: string) => {
        return (
          <div className="flex items-center justify-center">
            {icon === 'warning' && (
              <CircleAlert fill={Colors.error} className="text-white" />
            )}
            {icon === 'check' && (
              <CircleCheck fill={Colors.success} className="text-white" />
            )}
            {icon === 'circleX' && (
              <CircleX fill={Colors.error} className="text-white" />
            )}
            {icon === 'info' && (
              <CircleAlert fill={Colors.info} className="text-white" />
            )}
          </div>
        )
      }

      const getBackground = (background: string) => {
        if (background === 'success') return Colors.success
        if (background === 'error') return Colors.error
        return Colors.bgLight1
      }

      const getColor = (background: string) => {
        if (background !== 'default') return Colors.bgLight1
        return Colors.black
      }

      const handleActionButton = () => {
        if (actionButton === 'close') toast.dismiss(toastId)
        if (actionButton === 'refresh') location.reload()
      }

      const getActionButton = () =>
        actionButton ? (
          <Button
            variant="plain"
            className="w-[30px] ml-2"
            onClick={handleActionButton}>
            {actionButton === 'close' ? (
              <X color={getColor(background)} />
            ) : (
              <RotateCcw color={getColor(background)} />
            )}
          </Button>
        ) : null

      const handleRedirectTo = () => {
        router.push({ pathname: redirectTo?.() })
      }
      toast(
        <div
          className="flex items-center justify-between w-full cursor-pointer"
          onClick={handleRedirectTo}>
          <div className="flex flex-col flex-1 overflow-hidden">
            <p className="font-bold text-sm">{text}</p>
            {subText && (
              <p
                className="text-xs"
                style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                {subText}
              </p>
            )}
          </div>

          {/* Action Button aligned to the right */}
          {actionButton !== 'none' ? getActionButton() : ''}
        </div>,
        {
          id: toastId,
          duration: 5000,
          icon: getIcon(icon),
          position: position,
          style: {
            background: getBackground(background),
            color: getColor(background),
            ...style,
          },
        },
      )
    },
    [],
  )

  const contextValue = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within a ToastProvider')
  return context
}
