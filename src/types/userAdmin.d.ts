/*
 * Created Date: February 11th 2025, 8:43:46 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 11th 2025, 3:16:52 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

type SitesDataType = {
  siteId: number
  siteName: string
}

type DepartmentsDataType = {
  departmentId: string
  siteId: number
  description: string
  iconUrl: string
}

type DepartmentResponseDataType = {
  sites: SitesDataType[]
  departments: DepartmentsDataType[]
  message: string
  hasData: boolean
}

type SelectionDataType = {
  value: string
  label: string
}

type UserAdminRoleDataTypes = {
  isSuccess: boolean
  errorMessage: string | null
  data: [
    {
      id: string
      name: string
    },
  ]
}

type AdminRegisterUserParamsDataType = {
  roleId: string
  department: string
  username: string
  password: string
  firstName: string
  middleName: string
  lastName: string
  gender: string
  birthDate: string
  mobileNumber: string
  emailAddress: string
  suffix?: string
  userId?: string
}

interface IProfileUser {
  name: string
  department: string
  emailAddress: string
  role: string
  dateCreated: string
  userId: string
}

interface IUserAdminProfile {
  profileForEdit: UsersAdminDataType
  userAdminProfile: UsersAdminDataType[]
  hasHydrated: boolean
}

interface IUserAdminProfileActions {
  setProfile: (_profile: UsersAdminDataType[]) => void
  setHasHydrated: (_value: boolean) => void
  setProfileForEdit: (_value: string) => void
  reset: (_value: IUserAdminProfile) => void
}

type GetAdminUsersParamsDataTypes = {
  pagination: {
    pageNumber: number
    pageSize: number
  }
}

type UsersAdminDataType = {
  userId: string
  name: string
  department: string
  emailAddress: string
  role: string
  dateCreated: string
  departmentId: string
  firstName: string
  lastName: string
  middleName: string
  mobileNo: string
  roleId: string
  userName: string
}

type GedAdminResponseDataType = {
  message: string
  isOK: boolean
  data: UsersAdminDataType[]
  totalRecords: number
  pageNumber: number
  pageSize: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

type AdminUsersTableColumns = keyof UsersAdminDataType

type GetAdminUserDetailsResponseType = {
  isSuccess: boolean
  errorMessage: string
  data: AdminUserDetailType | null
}

type AdminUserDetailType =
  | typeof UsersAdminDataType
  | {
      dateCreated: Date
    }
