/*
 * Created Date: January 27th 2025, 3:37:38 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 18th 2025, 5:11:49 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React from 'react'
import { useRouter } from 'next/router'
import PaymentsForm from '@/components/forms/PaymentsForm'
import ContentContainer from '@/components/layouts/ContentContainer'

const PaymentTransaction = () => {
  const router = useRouter()
  const { accountNo, site } = router.query

  return (
    <main className="pb-10 pl-15 pr-15">
      <ContentContainer
        title="Transaction Details"
        hasTitleButton={false}
        className="content-container"
        contentClassName="p-4 gap-4">
        <PaymentsForm accountNo={accountNo as string} site={site as string} />
      </ContentContainer>
    </main>
  )
}

export default PaymentTransaction
