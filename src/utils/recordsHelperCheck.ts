import { NEW_DEPARTMENT_LIST, NEW_DEPARTMENTS_ID } from '@/utils/fixtures'

type CheckFunc = () => boolean

interface IComparisonResult {
  isCardio: CheckFunc
  isRadio: CheckFunc
  isLaboratory: CheckFunc
  isNeuro: CheckFunc
  isPulmunary: CheckFunc
  isEndoscopy: CheckFunc
  isCytology: CheckFunc
}

type ParamsDataTypes = {
  department: string
  departmentId: string | number
}

export const checkIdAndNameService = ({
  department,
  departmentId,
}: ParamsDataTypes): IComparisonResult => {
  const compareStringCardio =
    ` ${NEW_DEPARTMENT_LIST.CARDIO_UNIT} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.CARDIO_UNIT]}`.toLocaleLowerCase()
  const compareStringRadio =
    ` ${NEW_DEPARTMENT_LIST.SPECIAL_IMAGING} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.SPECIAL_IMAGING]} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.SPECIAL_IMAGING_RADIO]}`.toLocaleLowerCase()
  const compareStringLaboratory =
    ` ${NEW_DEPARTMENT_LIST.LABORATORY} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.LABORATORY]}`.toLocaleLowerCase()
  const compareStringNeuro =
    ` ${NEW_DEPARTMENT_LIST.NEURO_UNIT} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.NEURO_UNIT]}`.toLocaleLowerCase()
  const compareStringPulmunary =
    ` ${NEW_DEPARTMENT_LIST.PULMUNARY_UNIT} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.PULMUNARY_UNIT]}`.toLocaleLowerCase()
  const compareStringEndoscopy =
    ` ${NEW_DEPARTMENT_LIST.ENDOSCOPY_UNIT} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.ENDOSCOPY_UNIT]}`.toLocaleLowerCase()
  const compareStringCytology =
    ` ${NEW_DEPARTMENT_LIST.CYTOLOGY} ${NEW_DEPARTMENTS_ID[NEW_DEPARTMENT_LIST.CYTOLOGY]}`.toLocaleLowerCase()

  const departmentName = department.toString().toLocaleLowerCase().trim()
  const departmentIdString = departmentId.toString().trim()

  return {
    isCardio: () =>
      compareStringCardio.includes(departmentName) ||
      compareStringCardio.includes(departmentIdString),
    isRadio: () =>
      compareStringRadio.includes(departmentName) ||
      compareStringRadio.includes(departmentIdString),
    isLaboratory: () =>
      compareStringLaboratory.includes(departmentName) ||
      compareStringLaboratory.includes(departmentIdString),
    isNeuro: () =>
      compareStringNeuro.includes(departmentName) ||
      compareStringNeuro.includes(departmentIdString),
    isPulmunary: () =>
      compareStringPulmunary.includes(departmentName) ||
      compareStringPulmunary.includes(departmentIdString),
    isEndoscopy: () =>
      compareStringEndoscopy.includes(departmentName) ||
      compareStringEndoscopy.includes(departmentIdString),
    isCytology: () =>
      compareStringCytology.includes(departmentName) ||
      compareStringCytology.includes(departmentIdString),
  }
}

export const groupDepartments = (
  departments: NewSortValueDataType[],
): NewSortValueDataType[] => {
  const uniqueDepartments = departments.reduce(
    (
      accu: { [key: string]: NewSortValueDataType },
      item: NewSortValueDataType,
    ) => {
      const accData = accu[item.departmentId || '-1']
      if (accData) {
        if (accData.siteIds) {
          accData.siteIds.push(item.siteId)
        } else {
          accData.siteIds = [item.siteId]
        }

        return { ...accu, ...{ [accData.departmentId || '-1']: accData } }
      } else {
        return { ...accu, ...{ [item.departmentId || '-1']: item } }
      }
    },
    {},
  )

  return Object.values(uniqueDepartments)
}
