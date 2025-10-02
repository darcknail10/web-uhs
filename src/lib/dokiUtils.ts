/*
 * Created Date: July 9th 2025, 1:12:20 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 11:30:14 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import {
  DX_DEPARTMENT_CUSTOM_SORT,
  DX_DEPARTMENT_DISPLAY_NAMES,
  PATIENT_STATUS_VALUE,
} from '@/fixtures/doki'

export const getIconDisplayMode = (
  status: string,
  has_pay_venue: boolean,
  isRoomMode: boolean = false,
): ProfessionalFeeModeType | null => {
  if (has_pay_venue) {
    if (isRoomMode) {
      return 'OK'
    }
    return 'PF OK'
  }

  if (
    [
      PATIENT_STATUS_VALUE.FOR_DISCHARGE,
      PATIENT_STATUS_VALUE.ER_FOR_DISCHARGE,
    ].includes(status) &&
    !has_pay_venue
  ) {
    return 'PF'
  }

  return null
}

export const reduceFunctionForStatusCount = (acc: number): number => acc + 1

export function sortDepartmentsCustom(
  departments: NewSortValueDataType[],
): NewSortValueDataType[] {
  const sorted = departments.sort((a, b) => {
    const indexA =
      DX_DEPARTMENT_CUSTOM_SORT[a.description.trim()] ?? Number.MAX_SAFE_INTEGER
    const indexB =
      DX_DEPARTMENT_CUSTOM_SORT[b.description.trim()] ?? Number.MAX_SAFE_INTEGER
    return indexA - indexB
  })

  return sorted.map(dept => ({
    ...dept,
    displayName:
      DX_DEPARTMENT_DISPLAY_NAMES[dept.description.trim()] ??
      dept.description.trim(),
  }))
}
