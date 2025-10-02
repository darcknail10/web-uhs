/*
 * Created Date: January 18th 2025, 8:20:41 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 18th 2025, 10:13:46 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticServiceDetails from '@/components/layouts/diagnostics-and-services/DiagnosticServiceDetails'
import { getDiagnosticProceduresDetails } from '@/services/diagnosticService'
import { DIRECTORY_LIST, PAGE_URL } from '@/utils/fixtures'

const DiagnosticServiceDetailsPage = () => {
  const router: NextRouter = useRouter()
  const { id, siteId } = router.query
  const [data, setData] = useState<
    GetDepartmentServiceDetailsResponseType | undefined
  >(undefined)

  useEffect(() => {
    const fetchData = async () => {
      const result = await getDiagnosticProceduresDetails(
        id as string,
        siteId as string,
      )

      if (result) {
        setData({ ...result.data })
      } else {
        setData(undefined)
      }
    }

    if (id) {
      fetchData()
    }
  }, [id, siteId])

  return (
    <ContentContainer
      title={DIRECTORY_LIST.DIAGNOSTICS}
      hasTitleButton={false}
      className="max-w-[560px]"
      contentClassName="p-4 gap-4"
      onBack={() => router.back()}>
      <DiagnosticServiceDetails
        onClick={() => router.push(PAGE_URL.OUTPATIENT_DIAGNOSTICS)}
        {...data}
      />
    </ContentContainer>
  )
}

export default DiagnosticServiceDetailsPage
