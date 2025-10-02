/*
 * Created Date: January 14th 2025, 3:18:57 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: August 4th 2025, 9:27:47 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { PAY_VENUE_OPTIONS, PAY_VENUE_SPIELS } from '@/fixtures/doki'

import { MEDICAL_ACRONYMS, NO, YES } from './fixtures'

export const removeTrailingCountryCodeOnMobile = (value: string | number) => {
  const stringMobileNumber = value.toLocaleString()
  return stringMobileNumber.replace(/^(\+63|0)/, '')
}

export const replaceCountryCodeWithZeroOnMobile = (value: string | number) => {
  const stringMobileNumber = String(value)
  if (stringMobileNumber.startsWith('+63')) {
    return stringMobileNumber.replace(/^\+63/, '0')
  } else if (
    stringMobileNumber.startsWith('9') &&
    stringMobileNumber.length === 10
  ) {
    return '0' + stringMobileNumber
  }
}

export const toTitleCase = (value: string): string => {
  return value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const toTitleCaseWithAcronymsAndHyphenCaps = (value: string): string => {
  return value
    .toLowerCase()
    .split(' ')
    .map(word =>
      word
        .split('-')
        .map((subWord, index, parts) => {
          const match = subWord.match(
            /^([^a-zA-Z0-9]*)([a-zA-Z0-9]+)([^a-zA-Z0-9]*)$/,
          )
          if (!match) return subWord

          const [, prefix, core, suffix] = match
          const upperCore = core.toUpperCase()

          const isAcronym = MEDICAL_ACRONYMS.includes(upperCore)
          const isAfterAcronym =
            index > 0 && MEDICAL_ACRONYMS.includes(parts[0].toUpperCase())

          const transformed =
            isAcronym || isAfterAcronym
              ? upperCore
              : core.charAt(0).toUpperCase() + core.slice(1)

          return prefix + transformed + suffix
        })
        .join('-'),
    )
    .join(' ')
}

export const maskPhMobileNumber = (mobileNumber: MobileNumberType): string => {
  if (!mobileNumber?.countryCode || !mobileNumber?.number) {
    return ''
  }

  if (mobileNumber.number.length <= 6) {
    return ''
  }

  const prefix = mobileNumber.countryCode + '9'
  const visibleDigits = mobileNumber.number.slice(-2)
  const maskedLength = mobileNumber.number.length - 3
  const maskedPart = '*'.repeat(maskedLength)

  return `${prefix} ${maskedPart}${visibleDigits}`
}

export const maskEmail = (email: string): string => {
  if (typeof email !== 'string' || !email.includes('@')) {
    return ''
  }

  const [localPart, domain] = email.split('@')
  if (localPart.length <= 1) {
    return ''
  }

  const maskedLocal = `${localPart[0]}${'*'.repeat(localPart.length - 1)}`
  return `${maskedLocal}@${domain}`
}

export const formatAmount = (
  amount: string | number,
  withPesoSign = true,
): string => {
  let num: number

  if (typeof amount === 'string') {
    const parsedAmount = Number(amount)
    if (isNaN(parsedAmount)) {
      return 'Invalid amount' // Or throw an error, or handle it differently
    }
    num = parsedAmount
  } else {
    num = amount
  }

  return `${withPesoSign ? '₱' : ''}${num.toLocaleString('en', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export const capitalize = (text: string): string =>
  text.toLowerCase().replace(/\b\w/g, function (m) {
    return m.toUpperCase()
  })

export const getIdFromUrl = (url: string): string => {
  const urlTokens: string[] = url.split('/')
  return urlTokens.at(-1) ?? ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const dataURLtoFile = (dataUrl: any, filename: string) => {
  try {
    const arr = dataUrl.split(',') || ['']
    const mime = arr[0].match(/:(.*?);/)[1]
    const bstr = atob(arr[1])
    let n = bstr.length
    const u8arr = new Uint8Array(n)

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n)
    }

    return new File([u8arr], filename, { type: mime })
    // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (_error) {
    return ''
  }
}

export const base64toFile = (image: string): File => {
  const byteString = atob(image.split(',')[1])
  const ab = new ArrayBuffer(byteString.length)
  const ia = new Uint8Array(ab)
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i)
  }
  const blob = new Blob([ab], { type: 'image/jpeg' })
  const file = new File([blob], `photo_${Date.now()}.jpg`, {
    type: 'image/jpeg',
  })

  return file
}

export const downloadFileFromAzureBlob = (
  fileUri: string,
  fileName: string,
) => {
  const link = document.createElement('a')
  link.href = fileUri
  link.target = '_blank'
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export const parseAndFormatFullName = (
  fullName: string,
): {
  surname: string
  firstName: string
  middleName: string
  formatted: string
} => {
  const trimmed = fullName.trim()

  let surname = ''
  let firstName = ''
  let middleName = ''

  if (trimmed.includes(',')) {
    const [surnamePart, rest] = trimmed.split(',').map(part => part.trim())
    const restParts = rest.split(/\s+/)

    surname = surnamePart || ''
    if (restParts.length === 1) {
      firstName = restParts[0]
    } else if (restParts.length >= 2) {
      middleName = restParts.at(-1) || ''
      firstName = restParts.slice(0, -1).join(' ')
    }
  } else {
    const parts = trimmed.split(/\s+/)
    surname = parts[0] || ''
    firstName = parts[1] || ''
    middleName = parts[2] || ''
  }

  const formatted = `${surname} ${firstName} ${middleName}`.toUpperCase().trim()

  return {
    surname: surname.toUpperCase(),
    firstName: firstName.toUpperCase(),
    middleName: middleName.toUpperCase(),
    formatted,
  }
}

export const formatCurrencyInput = (
  e: React.ChangeEvent<HTMLInputElement>,
  onChange?: (value: string) => void,
) => {
  const input = e.target as HTMLInputElement
  const rawValue: string = input.value
  const caretPosition: number = input.selectionStart ?? 0

  // Remove ₱, commas, spaces and non-digit/dot characters
  let numericOnly: string = rawValue
    .replace(/[₱,\s]/g, '')
    .replace(/[^\d.]/g, '')

  // Ensure only one dot exists
  const dotIndex: number = numericOnly.indexOf('.')
  if (dotIndex !== -1) {
    const beforeDot: string = numericOnly.slice(0, dotIndex)
    const afterDot: string = numericOnly.slice(dotIndex + 1).replace(/\./g, '')
    numericOnly = `${beforeDot}.${afterDot}`
  }

  const hasDot: boolean = numericOnly.includes('.')
  const [intPartRaw = '', decPartRaw = '']: [string, string] =
    numericOnly.split('.') as [string, string]

  // Clean leading zeros
  const cleanedInt: string = intPartRaw.replace(/^0+(?!$)/, '') || '0'

  // Format integer part with commas
  const formattedInt: string = cleanedInt.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  // Truncate decimal (no rounding)
  const truncatedDecimal: string = decPartRaw.slice(0, 2)

  // Preview the full formatted string to check if it'll exceed 12
  const preview: string = hasDot
    ? `${formattedInt}.${truncatedDecimal}`
    : formattedInt

  // ✅ Enforce 12-character max (excluding ₱ and space)
  if (preview.length > 12) {
    return // ⛔ block input if resulting formatted string would exceed
  }

  // Compose final formatted value with prefix
  const formatted: string = hasDot
    ? `₱ ${formattedInt}.${truncatedDecimal}`
    : `₱ ${formattedInt}`

  // Emit updated formatted value
  onChange?.(formatted)

  // 🧠 Restore caret position on next paint
  requestAnimationFrame(() => {
    const el = e.target as HTMLInputElement
    const newLength: number = el.value.length
    const offset: number = newLength - rawValue.length
    const newCaret: number = caretPosition + offset

    el.setSelectionRange(newCaret, newCaret)
  })
}

export const stringCurrencyToNumeric = (amount: string) => {
  if (!amount) return

  const cleanedAmount: string = amount
    .replace(/₱/g, '')
    .replace(/,/g, '')
    .trim()

  return Number(cleanedAmount)
}

export const yesNoToBool = (value: string): boolean => {
  const normalized: string = value.trim().toUpperCase()
  if (normalized === YES) return true
  if (normalized === NO) return false
  return false
}

export const getPFSpielsForPayVenue = (
  payVenue: ProfessionalFeePayVenue,
  params: ProfessionalFeeSpielParams,
): string[] => {
  const spiels = PAY_VENUE_SPIELS[payVenue] ?? []
  const matched = spiels.find(entry => entry.condition(params))

  if (!matched) return []

  return matched.spiel.map((line: string) =>
    line.replace(/\₱\{amount\}/g, `₱${params.amount.toLocaleString()}`),
  )
}

export const normalizeImagePath = (path?: string): string => {
  if (!path) return ''
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return path.startsWith('/') ? path : '/' + path
}

export const getPayVenueFallback = (
  patientData: InPatientDataType | ERPatientType | null | undefined,
): string => {
  if (!patientData) return ''

  if (patientData.payvenue === 'W') {
    return (
      PAY_VENUE_OPTIONS.find(
        item => item.label === patientData.selected_payvenue,
      )?.value ?? ''
    )
  }

  return patientData.payvenue ?? ''
}
