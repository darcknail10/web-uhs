/*
 * Created Date: January 9th 2025, 7:12:41 am
 * Author: Kirby Lopez
 * Last Modified: August 20th 2025, 2:57:18 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import {
  addHours,
  addMinutes,
  endOfDay,
  format,
  formatDistanceToNow,
  isYesterday,
  parseISO,
  startOfDay,
  subDays,
} from 'date-fns'
import { DATETIME_FORMAT, RELATIVE_DAY_LABEL } from '@/utils/fixtures'

export const getYesterdate = () => {
  const date = new Date()
  date.setDate(date.getDate() - 1)
  return date
}

export const getOldestBirthday = () => new Date('1850-01-01')
export const getToday = () => new Date()

export const secondsToMinutesAndSeconds = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export const getGreeting = (): string => {
  const currentDate: Date = new Date()
  const hours: number = currentDate.getHours()
  const minutes: number = currentDate.getMinutes()
  const seconds: number = currentDate.getSeconds()

  if (hours >= 0 && hours < 12) {
    return 'Good Morning'
  }

  if (
    (hours >= 12 && hours < 18) ||
    (hours === 18 && minutes === 0 && seconds <= 59)
  ) {
    return 'Good Afternoon'
  }

  return hours >= 18 && minutes >= 1 ? 'Good Evening' : ''
}

export const dateWithOffset = (date: Date): Date => {
  const offset = date.getTimezoneOffset() || 0
  return new Date(date.getTime() - offset * 60 * 1000)
}

//Convert new Date() to YYYY-MM-DD Format
export const formatDateToISOString = (date: Date): string =>
  dateWithOffset(date).toISOString().split('T')[0]

export const formatDateTime = (date: Date, dateFormat: string): string =>
  format(date, dateFormat)

//Converts hh:mm:ss to hh:mm(AM/PM)
export const convertMilitaryTimeString = (timeString?: string): string => {
  if (!timeString) {
    console.warn('Invalid time string provided:', timeString)
    return ''
  }

  const timeTokens = timeString.split(':')
  if (timeTokens.length < 2) {
    console.warn('Unexpected time format:', timeString)
    return ''
  }

  let [hour, minute] = timeTokens
  hour = hour.padStart(2, '0')
  minute = minute.padStart(2, '0')

  const period = Number(hour) >= 12 ? 'PM' : 'AM'
  const hour12 = Number(hour) % 12 || 12

  return `${hour12.toString().padStart(2, '0')}:${minute}${period}`
}
//Converts a 12Hour time format(hh:mm(AM/PM)) to hh:mm:ss
export const convertToHHMMSS = (time12h: string) => {
  const [time, modifier] = time12h
    .toUpperCase()
    .split(/(AM|PM)/)
    .filter(Boolean)

  const timeParts = time.split(':').map(Number)
  let hours = timeParts[0]
  const minutes = timeParts[1]

  if (modifier === 'PM' && hours !== 12) hours += 12
  if (modifier === 'AM' && hours === 12) hours = 0

  const hh = String(hours).padStart(2, '0')
  const mm = String(minutes).padStart(2, '0')

  return `${hh}:${mm}:00`
}

export const computeAge = (birthdate: Date): number => {
  const today = new Date()
  let age = today.getFullYear() - birthdate.getFullYear()
  const monthDifference = today.getMonth() - birthdate.getMonth()

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthdate.getDate())
  ) {
    age--
  }

  return age
}
/* Sample Output:  30 mins ago */
export const getElapsedTime = (createdAt: Date) => {
  return formatDistanceToNow(new Date(createdAt), { addSuffix: true })
}

export const toLocalISOString = (date?: Date | null) => {
  if (!date) return ''

  return formatDateTime(new Date(date), DATETIME_FORMAT.ISO)
}

export const formatAppointmentDate = (
  dateString: string,
  startTime: string,
  endTime: string,
): FormatAppointmentDateReturnType => {
  const appointmentDate: Date = startOfDay(new Date(dateString.split('T')[0]))
  const startTimeTokens: string[] = startTime.split(':')
  const endTimeTokens: string[] = endTime.split(':')

  const appointmentStartDate: Date = addMinutes(
    addHours(appointmentDate, Number(startTimeTokens[0])),
    Number(startTimeTokens[1]),
  )
  const appointmentEndDate: Date = dateWithOffset(
    addMinutes(
      addHours(appointmentDate, Number(endTimeTokens[0])),
      Number(endTimeTokens[1]),
    ),
  )

  return {
    appointmentStartDate,
    appointmentEndDate,
  }
}

export const currentFullDate = () => {
  const currentDate: Date = new Date()
  const month: number = currentDate.getMonth() + 1 // Adding +1 because getMonth is zero-based
  const year: number = currentDate.getFullYear()

  return { month, year }
}

export const convert24hTo12h = (timeRange: string) => {
  return timeRange.replace(/\b(\d{2}):(\d{2})\b/g, (_, h, m) => {
    let hour: number = parseInt(h, 10)
    const suffix: string = hour >= 12 ? 'PM' : 'AM'
    hour = hour % 12 || 12
    return `${hour}:${m}${suffix}`
  })
}

export const addCommaAfterDate = (date: string) => {
  return date.replace(/(\w+ \d{1,2}) (\d{4})/, '$1, $2')
}

export const getRelativeDayLabel = (
  date: string | Date,
  dateFormat: string = DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
): RelativeDayLabel => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date

  if (isYesterday(parsedDate)) return RELATIVE_DAY_LABEL.YESTERDAY

  return format(parsedDate, dateFormat)
}

export const getDateRange = (
  days: number,
): { startDate: Date; endDate: Date } => {
  const today = new Date()
  const endDate = endOfDay(today)
  const startDate = startOfDay(subDays(today, days))

  return { startDate, endDate }
}
