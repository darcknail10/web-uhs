/*
 * Created Date: January 2nd 2025, 8:53:40 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 20th 2025, 8:40:59 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import AppointmentSubText from '@/components/ui/card/AppointmentSubText'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import CHHIcon from '@/public/icons/chh-logo.svg'
import DiagnosticsIcon from '@/public/icons/transactions/diagnostics-icon.svg'
import DTRIcon from '@/public/icons/transactions/dtr-icon.svg'
import PharmacyOrderIcon from '@/public/icons/transactions/pharmacy-order-icon.svg'
import {
  APPOINTMENT_CATEGORY,
  PAGE_URL,
  TRANSACTION_SERVICE_TYPE,
} from '@/utils/fixtures'

import AppointmentStatusBadge from '../badge/AppointmentStatusBadge'
import TextWithDateTime from '../content/TextWithDateTime'
import SvgFromUrl from '../custom/SvgFromUrl'

interface IAppointmentCardProps {
  id?: string | number
  serviceType: number | undefined
  title: string
  status: string
  provider: IProviderDetails
  date: string
  time: string
  requestNumber: string
  additionalSchedules?: number
  multpleRequestNo?: string[]
  iconUrl?: string | null
  category?: string
  onClick?: VoidFunctionType
  showButton?: boolean
  className?: string
  contentClassName?: string
  showStatus?: boolean
  schedulePosBottom?: boolean
}

const AppointmentCard: React.FC<IAppointmentCardProps> = ({
  id,
  serviceType,
  title,
  status,
  provider,
  date,
  time,
  requestNumber,
  additionalSchedules,
  multpleRequestNo,
  category,
  iconUrl,
  onClick,
  showButton = true,
  className,
  contentClassName,
  showStatus = true,
  schedulePosBottom = true,
}: IAppointmentCardProps): ReactNode => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    if (title) {
      setIsLoading(false)
    }
  }, [title])

  const handleOnClick = () => {
    if (!showButton) {
      if (router.pathname.includes(PAGE_URL.TRANSACTION_PHARMACY_ORDER)) {
        router.push(`${PAGE_URL.TRACK_PHARMACY_ORDER}/${id}?from=transaction`)
      } else if (serviceType === TRANSACTION_SERVICE_TYPE.PharmacyOrder) {
        router.push(`${PAGE_URL.TRANSACTION_PHARMACY_ORDER}/${id}`)
      } else if (serviceType === TRANSACTION_SERVICE_TYPE.DTRAdmission) {
        router.push(
          `${PAGE_URL.TRANSACTION_DTR_ADMISSION}/${id}/?from=transaction`,
        )
      } else if (
        serviceType === TRANSACTION_SERVICE_TYPE.DiagnosticsAndProcedures
      ) {
        router.push(`${PAGE_URL.TRANSACTION_DIAGNOSTICS_AND_PROCEDURES}/${id}`)
      } else if (serviceType === TRANSACTION_SERVICE_TYPE.MedicalRecords) {
        router.push(`${PAGE_URL.TRANSACTION_MEDICAL_RECORDS}/${id}`)
      }
    }
  }

  const getAppointmentIcon = (title: string): StaticImport => {
    switch (title) {
      case APPOINTMENT_CATEGORY.DTR:
        return DTRIcon
      case APPOINTMENT_CATEGORY.PHARMACY_ORDER:
        return PharmacyOrderIcon
      case APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES:
        return DiagnosticsIcon
      default:
        return CHHIcon
    }
  }

  const generateIcon = (iconUrl: string | null | undefined): ReactNode => {
    if (iconUrl) {
      return <SvgFromUrl url={iconUrl} />
    }

    return (
      <Image src={getAppointmentIcon(title)} alt="" width={40} height={40} />
    )
  }

  return (
    <Card className={className}>
      <CardContent
        className={clsx(
          cn(
            'flex p-4 gap-2 w-[372px] cursor-default h-full',
            contentClassName,
          ),
          { 'hover:cursor-pointer': !showButton },
        )}
        onClick={handleOnClick}>
        <div className="flex flex-col flex-1 gap-1.5 text-xs">
          <div className="flex justify-between">
            <div className="flex flex-col flex-1 gap-0.5">
              {isLoading ? (
                <>
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-32" />
                </>
              ) : (
                <>
                  {multpleRequestNo && multpleRequestNo.length > 1 && (
                    <span className="caption-regular text-textPrimary">
                      {category}
                    </span>
                  )}
                  <span
                    className={`text-textPrimary ${
                      showButton ? 'bodysub-bold' : 'h6-bold'
                    }`}>
                    {multpleRequestNo && multpleRequestNo.length > 1
                      ? 'Multiple Transactions'
                      : title}
                  </span>
                  <div className="flex flex-col caption-regular text-zinc-500">
                    {multpleRequestNo && multpleRequestNo.length > 1 ? (
                      multpleRequestNo.map(multpleRequestNo => (
                        <AppointmentSubText
                          key={multpleRequestNo}
                          text={multpleRequestNo}
                        />
                      ))
                    ) : (
                      <>
                        <TextWithDateTime
                          date={date}
                          time={time}
                          schedulePosBottom={schedulePosBottom}
                          additionalSchedules={additionalSchedules ?? 0}
                          serviceType={serviceType}
                          status={status}
                        />
                        <AppointmentSubText text={provider.name} />
                        <AppointmentSubText text={requestNumber} />
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col items-end justify-between gap-4">
              {isLoading ? (
                <Skeleton className="h-10 w-10 rounded-full" />
              ) : (
                (!multpleRequestNo || multpleRequestNo?.length === 1) &&
                generateIcon(iconUrl)
              )}
              {isLoading ? (
                <Skeleton className="h-5 w-16" />
              ) : (
                showStatus && <AppointmentStatusBadge status={status} />
              )}
            </div>
          </div>

          {showButton &&
            (isLoading ? (
              <Skeleton className="h-8 w-full rounded-md" />
            ) : (
              <Button
                size="sm"
                className="appointment-btn bodysub-bold mt-auto"
                onClick={onClick}>
                View Details
              </Button>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default AppointmentCard
