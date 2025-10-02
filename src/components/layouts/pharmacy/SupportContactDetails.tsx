/*
 * Created Date: February 6th 2025, 12:25:32 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 13th 2025, 10:15:32 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import SupportContactTable from '@/components/ui/table/SupportContactTable'

const SupportContactDetails: React.FC = (): ReactNode => {
  const supportCenters: ISupportContactTableProps[] = [
    {
      location: 'Cebu',
      mobilePhone: '9688734486',
      email: 'chhc_pharmacy_@chonghua.com.ph',
    },
    {
      location: 'Mandaue',
      mobilePhone: '9285172160',
      email: 'chhm_pharmacy_@chonghua.com.ph',
    },
    {
      location: 'MedMall',
      mobilePhone: '9688961456',
      email: '-',
    },
  ]

  return supportCenters.map(supportCenter => (
    <SupportContactTable
      key={supportCenter.location}
      location={supportCenter.location}
      mobilePhone={supportCenter.mobilePhone}
      email={supportCenter.email}
    />
  ))
}

export default SupportContactDetails
