/*
 * Created Date: June 19th 2025, 1:41:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 10:23:12 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { BRANCH_CODES } from '@/utils/fixtures'

type GetInsuranceParamsType = {
  insurance_company: string | null
  insurance_hmo: string | null
  insurance_others: string | null
}

const cebuRoomsScore: Record<string, number> = {
  CCU: 1,
  DRM: 2,
  NICU: 3,
  '3B': 4,
  PICU: 5,
  '3C': 6,
  '4B': 7,
  '4C': 8,
  ICU: 9,
  INT: 10,
  NCU: 11,
  '5A': 12,
  '5B': 13,
  '5C': 14,
  PWD: 15,
  '6A': 16,
  '6B': 17,
  '7A': 18,
  '7B': 19,
  '8A': 20,
  '8B': 21,
  '9A': 22,
  '9B': 23,
  '10A': 24,
  '10B': 25,
  '11A': 26,
  '11B': 27,
}

const mandaueRooms: Record<string, number> = {
  DRM: 1,
  MICU: 2,
  NICU: 3,
  NUR: 4,
  PICU: 5,
  '6A': 6,
  '6B': 7,
  '7A': 8,
  '7B': 9,
  '7C': 10,
  '7D': 11,
  '8A': 12,
  '8B': 13,
  '8C': 14,
  '8D': 15,
  '9A': 16,
  '9B': 17,
  '9C': 18,
  '9D': 19,
  '10A': 20,
  '10B': 21,
  '10C': 22,
  '10D': 23,
  '11A': 24,
  '11B': 25,
  '11C': 26,
  '11D': 27,
  '12A': 28,
  '12B': 29,
  '12C': 30,
  '12D': 31,
}

export const sortByAscendingFloors = (
  data: GroupedByFloorType[],
  site = BRANCH_CODES.CEBU,
): GroupedByFloorType[] => {
  const scores: Record<string, number> =
    site === BRANCH_CODES.MANDAUE ? mandaueRooms : cebuRoomsScore
  return data.sort(
    (a, b) => scores[a.floorDescription] - scores[b.floorDescription],
  )
}

export const sortByDescendingFloors = (
  data: GroupedByFloorType[],
  site = BRANCH_CODES.CEBU,
): GroupedByFloorType[] => {
  const scores: Record<string, number> =
    site === BRANCH_CODES.MANDAUE ? mandaueRooms : cebuRoomsScore
  return data.sort(
    (a, b) => scores[b.floorDescription] - scores[a.floorDescription],
  )
}

export const getInsurance = ({
  insurance_company,
  insurance_hmo,
  insurance_others,
}: GetInsuranceParamsType): string | null => {
  if (insurance_company?.trim()) {
    return insurance_company
  }

  if (insurance_hmo?.trim()) {
    return insurance_hmo
  }

  if (insurance_others?.trim()) {
    return insurance_others
  }

  return null
}
