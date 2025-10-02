/*
 * Created Date: January 19th 2025, 3:09:14 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 17th 2025, 2:49:23 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC } from 'react'
import { NextRouter, useRouter } from 'next/router'
import LaboratoryServiceCard from '@/components/ui/card/LaboratoryServiceCard'

const ServicesList: FC<IServicesListProps> = ({
  services,
  onClick,
  truncatePreperation,
  truncateTurnaroundTime,
}) => {
  const router: NextRouter = useRouter()

  const handleClick = (service: DepartmentService) => {
    if (onClick) {
      onClick(service)
      return
    }

    const basePath = router.pathname.substring(
      0,
      router.pathname.lastIndexOf('['),
    )
    router.push(`${basePath}/details/${service.id}`)
  }

  return (
    <div className="search-list-grid">
      {services.map(service => (
        <LaboratoryServiceCard
          key={`laboratory-service-${service.id}-${service.siteId}`}
          serviceName={service.name}
          truncatePrerequisite={truncatePreperation}
          prerequisite={service.preparation}
          truncateReleaseOfResult={truncateTurnaroundTime}
          releaseOfResult={service.turnaroundTime}
          isAppointment={service.isAppointment}
          location={service.site}
          onClick={() => handleClick(service)}
        />
      ))}
    </div>
  )
}

export default ServicesList
