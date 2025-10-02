/*
 * Created Date: January 9th 2025, 3:09:34 pm
 * Author: Kirby Lopez
 * Last Modified: January 13th 2025, 11:54:38 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import toast, { ToastBar, Toaster, ToasterProps } from 'react-hot-toast'
import { Colors } from '@/fixtures/colors'
import ErrorIcon from '@/public/icons/error.svg'
import SuccessIcon from '@/public/icons/success.svg'

interface IStyledToasterProps extends ToasterProps {
  toasterStyle?: React.CSSProperties
}

const StyledToaster: FC<IStyledToasterProps> = ({ toasterStyle, ...props }) => {
  return (
    <Toaster
      {...props}
      toastOptions={{
        style: {
          display: 'flex',
          padding: '0.9rem',
          width: '100%',
          maxWidth: '100%',
          ...toasterStyle,
        },
        success: {
          style: {
            background: Colors.success,
            color: Colors.toastText,
            fontFamily: 'Poppins-Bold',
            fontSize: '0.75rem',
            fontWeight: 900,
          },
          icon: (
            <Image src={SuccessIcon} alt="success" width={20} height={20} />
          ),
        },
        error: {
          style: {
            background: Colors.error,
            color: Colors.toastText,
            fontFamily: 'Poppins-Bold',
            fontSize: '0.75rem',
            fontWeight: 900,
          },
          icon: <Image src={ErrorIcon} alt="error" width={20} height={20} />,
        },
      }}>
      {t => (
        <ToastBar toast={t}>
          {({ icon, message }) => (
            <>
              {icon}
              <div className="toast-message flex-grow">{message}</div>
              {t.type !== 'loading' && (
                <button className="p-0" onClick={() => toast.dismiss(t.id)}>
                  <X size={18} />
                </button>
              )}
            </>
          )}
        </ToastBar>
      )}
    </Toaster>
  )
}

export default StyledToaster
