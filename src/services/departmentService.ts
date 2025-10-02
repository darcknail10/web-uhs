/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 16th 2025, 6:34:03 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:22:57 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getALLDepartments =
  async (): Promise<GetDepartmentsResponseType> => {
    try {
      const { data } = await api.get(endpoints.DEPARTMENT)
      return data.data
    } catch (error: any) {
      console.error(
        'Get Departments error: ',
        error?.message ?? 'An error occurred',
      )
      return {
        departments: [],
        sites: [],
      }
    }
  }

export const getDepartments = async ({
  siteId,
  query,
}: GetDepartmentsRequestType): Promise<GetDepartmentsResponseType> => {
  try {
    const { data } = await api.get(endpoints.DEPARTMENT, {
      params: {
        siteId,
        query,
      },
    })

    const groupedPerDepartmentId = Object.groupBy(
      data.data.departments,
      ({ departmentId }: DepartmentDetailsType) => departmentId,
    )

    const groupedData: GroupedDepartmentDetailsType[] = []
    Object.keys(groupedPerDepartmentId).forEach(key => {
      const currentDepartment: DepartmentDetailsType[] | undefined =
        groupedPerDepartmentId[key]

      if (currentDepartment) {
        groupedData.push({
          ...currentDepartment[0],
          siteId: currentDepartment.map(
            (department: DepartmentDetailsType) => department.siteId,
          ),
        })
      }
    })

    const sortedDepartments = groupedData.sort((a, b) =>
      a.description.localeCompare(b.description),
    )

    return {
      ...data.data,
      departments: [...sortedDepartments],
    }
  } catch (error: any) {
    console.error(
      'Get Departments error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      departments: [],
      sites: [],
    }
  }
}

export const getDepartmentServices = async ({
  departmentId,
  siteId,
  payload,
}: GetDepartmentServicesRequestType & {
  payload?: Partial<{ filters: object }>
}): Promise<GetDepartmentServicesResponseType> => {
  try {
    const { data } = await api.post(endpoints.DEPARTMENT_SERVICES, payload, {
      params: { departmentId, siteId },
    })

    const services = data?.data?.services?.data
    const formattedServices = services.map(
      (item: {
        serviceId: number
        description: string
        preparation: string
        estimatedTAT: string
        siteDescription: string
        siteId: number
        isPackage?: string
        isPrescription?: string
        hisSiteCode?: string
      }) => ({
        id: item.serviceId,
        name: item.description,
        preparation: item.preparation,
        turnaroundTime: item.estimatedTAT,
        site: item.siteDescription,
        siteId: item.siteId,
        isPackage: item.isPackage,
        isPrescription: item.isPrescription,
        hisSiteCode: item.hisSiteCode,
      }),
    )

    return {
      ...data?.data?.services,
      data: formattedServices,
    }
  } catch (error: any) {
    console.error(
      'Get Department Services error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      data: [],
      totalRecords: 0,
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    }
  }
}

export const getServiceDetails = async (
  serviceId: string,
): Promise<GetDepartmentServiceDetailsResponseType | undefined> => {
  try {
    const { data } = await api.get(
      `${endpoints.DEPARTMENT_SERVICES}/${serviceId}`,
    )
    return data.data
  } catch (error: any) {
    console.error(
      'Get Service Details error: ',
      error?.message ?? 'An error occurred',
    )
  }
}
