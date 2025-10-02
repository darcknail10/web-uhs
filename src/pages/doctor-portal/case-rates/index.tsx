/*
 * Created Date: August 6th 2025, 3:05:20 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 6th 2025, 3:24:58 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import CaseRatesForm from '@/components/forms/CaseRatesForm'
import ContentContainer from '@/components/layouts/ContentContainer'
import { DOCTOR_SIDEBAR_OPTION } from '@/fixtures/doki'

const CaseRatesPage: React.FC = (): ReactNode => (
  <ContentContainer
    title={DOCTOR_SIDEBAR_OPTION.CASE_RATES}
    hasTitleButton={false}
    className="content-container h-3/4">
    <CaseRatesForm contentClassName="h-80" />
  </ContentContainer>
)

export default CaseRatesPage
