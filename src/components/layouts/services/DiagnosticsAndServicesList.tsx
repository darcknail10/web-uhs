/*
 * Created Date: December 27th 2024, 5:53:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 12th 2025, 1:15:26 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import HospitalServiceCard from '@/components/ui/card/HospitalServiceCard'
import InlineSvg from '@/components/ui/custom/SvgFetch'

const DiagnosticsAndServicesList: React.FC<
  ICardListProps & {
    title?: string
    site?: string | number
    onClick?: (_value: ICardListItem & { title?: string }) => void
  }
> = ({ keyPrefix, listItems, site, onClick }): ReactNode => {
  const router: NextRouter = useRouter()

  const handleClick = (item: ICardListItem & { title?: string }) => {
    if (onClick) {
      onClick(item)
      return
    }

    router.push({
      pathname: `${router.asPath}/viewResult`,
      query: {
        departmentName: item.description ?? item.title ?? '',
        departmentId: item.departmentId,
        site: site,
      },
    })
  }

  return (
    <div className="service-list-grid">
      {listItems.map((item, index) => (
        <HospitalServiceCard
          key={`${keyPrefix}-${index}`}
          label={item.description ?? item.title ?? ''}
          onClick={() => handleClick(item)}>
          <InlineSvg
            key={`Icon-${keyPrefix}-${index}`}
            svgUrl={item?.iconUrl}
          />
        </HospitalServiceCard>
      ))}
    </div>
  )
}

export default DiagnosticsAndServicesList
