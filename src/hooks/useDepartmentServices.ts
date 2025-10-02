import { useCallback, useEffect, useState } from 'react'
import { getDiagnosticDepartmentServices } from '@/services/diagnosticService'

interface UseDepartmentServicesProps {
  departmentSiteId: string
  siteId: string
}

const useDepartmentServices = ({
  departmentSiteId,
  siteId,
}: UseDepartmentServicesProps) => {
  const [services, setServices] = useState<Option[]>([])
  const [detailedServices, setDetailedServices] = useState<
    DiagnosticDepartmentsServicesData[]
  >([])
  const [isServicesLoading, setIsServicesLoading] = useState<boolean>(false)

  const fetchServices = useCallback(async () => {
    if (!departmentSiteId) return

    setIsServicesLoading(true)
    try {
      const { data } = await getDiagnosticDepartmentServices({
        departmentSiteId,
        siteId,
        isCxiOnline: true,
        pageNumber: 1,
        pageSize: 2000,
      })
      setServices(
        data.map((service: DiagnosticDepartmentsServicesData) => ({
          label: service.description,
          value: service.serviceId,
        })),
      )

      setDetailedServices([...data])

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Error fetching department services:', error)
      setServices([])
    } finally {
      setIsServicesLoading(false)
    }
  }, [departmentSiteId, siteId])

  useEffect(() => {
    fetchServices()
  }, [fetchServices])

  return {
    services,
    detailedServices,
    isServicesLoading,
    refetch: fetchServices,
  }
}

export default useDepartmentServices
