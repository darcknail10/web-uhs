/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Wednesday January 8th 2025
 * Last Modified by: Kirby Lopez
 * Last Modified time: 4amt4ti174
 * ---------------------------------------------
 */

import React, { ReactNode } from 'react'
import RegistrationForm from '@/components/forms/RegistrationForm'
import AccountInformationFormLayout from '@/components/layouts/forms/AccountInformationFormLayout'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const RegistrationPage: NextPageWithLayout = (): ReactNode => (
  <AccountInformationFormLayout label="Create Account" withBackButton={true}>
    <RegistrationForm />
  </AccountInformationFormLayout>
)

RegistrationPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default RegistrationPage
