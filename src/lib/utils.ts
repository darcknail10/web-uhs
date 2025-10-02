import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import {
  convertMilitaryTimeString,
  dateWithOffset,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  APPOINTMENT_STATUS,
  DATETIME_FORMAT,
  NOTIFICATION_SERVICE_TYPES,
  PAGE_URL,
} from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getDisplayStatus = (status: string): string => {
  if (status === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT) {
    return APPOINTMENT_STATUS.PENDING_PAYMENT
  }

  if (status === APPOINTMENT_STATUS.PENDING_CONFIRMATION) {
    return APPOINTMENT_STATUS.PENDING_CONFIRMATION_WITHOUT_PARENTHESIS
  }

  return capitalize(status)
}

export const generateStatusAfterPayment = (
  status: string,
  from?: string,
  success?: string,
): string => {
  if (from && success) {
    if (from === 'payment') {
      if (success === 'true') {
        return APPOINTMENT_STATUS.PAYMENT_SUCCESS
      } else if (success === 'false') {
        return APPOINTMENT_STATUS.PAYMENT_FAILED
      }
    }
  }
  return status
}

export const getOldestPastAppointment = (
  appointments: AppointmentRequestType[],
): AppointmentRequestType | null => {
  if (!appointments?.length) return null

  const now: Date = new Date()

  const toDateTime = (dateStr: string, timeStr: string): Date =>
    new Date(`${dateStr.split('T')[0]}T${timeStr}`)

  const pastAppointments: AppointmentRequestType[] = appointments.filter(
    app => {
      const appDate: Date = toDateTime(app.appointmentDate, app.startTime)
      return appDate < now
    },
  )

  if (!pastAppointments.length) return null

  return pastAppointments.reduce((oldest, current) => {
    const currentDate: Date = toDateTime(
      current.appointmentDate,
      current.startTime,
    )
    const oldestDate: Date = toDateTime(
      oldest.appointmentDate,
      oldest.startTime,
    )

    return currentDate < oldestDate ? current : oldest
  })
}
export const formatServiceRequestData = (
  data: GetServiceRequestsResponseType[],
): AppointmentType[] =>
  data?.map((item: GetServiceRequestsResponseType) => {
    const { schedule, startTime, endTime } = item
    const scheduleTokens: string[] = schedule.split(' ')
    const farthest: AppointmentRequestType | null = getOldestPastAppointment(
      item.requests ?? [],
    )

    const date: string = formatDateTime(
      dateWithOffset(
        new Date(
          farthest?.appointmentDate
            ? farthest.appointmentDate.split('T')[0]
            : scheduleTokens[0],
        ),
      ),
      DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
    )
    const from: string = farthest?.startTime
      ? convertMilitaryTimeString(farthest.startTime)
      : convertMilitaryTimeString(startTime)
    const to: string = farthest?.endTime
      ? convertMilitaryTimeString(farthest.endTime)
      : convertMilitaryTimeString(endTime)

    return {
      id: item.serviceRequestId,
      referenceId: item.referenceId ?? '',
      title: item.description,
      status: getDisplayStatus(item.statusDescription || item.status),
      provider: { name: item.siteCode },
      date: date,
      time: from && to ? `${from} - ${to}` : '',
      requestNumber: `Request #${item.requestNo}`,
      iconUrl: item.iconUrl,
      serviceType: item.serviceType,
      requests: item.requests,
    }
  })

export const formatAppointmentTimeSlot = (timeSlot?: string) => {
  const slot: TimeSlotType | undefined = timeSlot as TimeSlotType | undefined
  const formattedTimeSlot: string | undefined = slot
    ? `${convertMilitaryTimeString(slot.startTime ?? '')} - ${convertMilitaryTimeString(slot.endTime ?? '')}`
    : undefined

  return formattedTimeSlot
}

export const formatDxOrders = (orders: DxOrderType[]): DxOrderType[] =>
  orders.map(result => {
    return {
      departmentSite: result.departmentSite,
      appointmentDate: result?.appointmentDate || undefined,
      appointmentTimeSlot: formatAppointmentTimeSlot(
        result.appointmentTimeSlot,
      ),
      description: result.description,
      estimatedTat: result.estimatedTat,
      isPackageOffer: result.isPackageOffer,
      isPrescriptionRequired: result.isPrescriptionRequired,
      preparation: result.preparation,
      price: result.price,
      productCode: result.productCode,
      isSelected: result.isSelected ?? false,
    }
  })

export const redirectByServiceType = (
  serviceType: string,
  requestId: number,
): string => {
  const serviceTypeMap: Record<string, string> = {
    [NOTIFICATION_SERVICE_TYPES.DIAGNOSTIC]:
      PAGE_URL.TRANSACTION_DIAGNOSTICS_AND_PROCEDURES,
    [NOTIFICATION_SERVICE_TYPES.DTR_ADMISSION]:
      PAGE_URL.TRANSACTION_DTR_ADMISSION,
    [NOTIFICATION_SERVICE_TYPES.MEDICAL_RECORD]:
      PAGE_URL.TRANSACTION_MEDICAL_RECORDS,
    [NOTIFICATION_SERVICE_TYPES.PHARMACY_ORDER]:
      PAGE_URL.TRANSACTION_PHARMACY_ORDER,
  }

  const basePath = serviceTypeMap[serviceType]
  return basePath ? `${basePath}/${requestId}` : PAGE_URL.TRANSACTIONS
}

export const formatTrendChartData = (data: TrendDataType[]): Option[] => {
  return data.length
    ? data.map(item => ({
        label: item.date,
        value: String(item.value),
      }))
    : [{ label: '', value: '' }]
}
