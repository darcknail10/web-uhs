/*
 * Created Date: January 10th 2025, 11:23:38 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 31st 2025, 10:36:39 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import AccountRecoveryForm from '@/components/forms/AccountRecoveryForm'
import GenerateOTP from '@/components/forms/AccountRecoveryForm/GenerateOTP'
import ResetPassword from '@/components/forms/AccountRecoveryForm/ResetPassword'
import ResetPasswordSuccess from '@/components/forms/AccountRecoveryForm/ResetPasswordSuccess'
import VerifyOTP from '@/components/forms/AccountRecoveryForm/VerifyOTP'
import AccountInformationFormLayout from '@/components/layouts/forms/AccountInformationFormLayout'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import ResetPasswordModal from '@/components/ui/modal/ResetPasswordModal'
import SelectRoleModal from '@/components/ui/modal/SelectRoleModal'
import useUiStore from '@/state/useUiStore'
import { PAGE_URL, ROLE } from '@/utils/fixtures'

const AccountRecoveryPage: NextPageWithLayout = (): ReactNode => {
  const router: NextRouter = useRouter()
  const verifyAccountStep: AccountRecoveryStepType = useUiStore(
    state => state.accountRecoveryStep,
  )
  const [isAccountRecoveryMode, setIsAccountRecoveryMode] =
    useState<boolean>(false)
  const [isSelectRoleModalOpen, setIsSelectRoleModalOpen] =
    useState<boolean>(true)
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] =
    useState<boolean>(false)
  const [selectedRole, setSelectedRole] = useState<string>()

  const getVerificationStep = (step: AccountRecoveryStepType): ReactNode => {
    switch (step) {
      case 'generateOTP':
        return <GenerateOTP />
      case 'verifyOTP':
        return <VerifyOTP />
      case 'resetPassword':
        return <ResetPassword />
      case 'success':
        return <ResetPasswordSuccess />
      default:
        return <AccountRecoveryForm />
    }
  }

  const onSelectRole = (value: string) => {
    setSelectedRole(value)
  }

  const handleCloseSelectRoleModal = (isOpen: boolean) => {
    setIsSelectRoleModalOpen(isOpen)
    router.push(PAGE_URL.LOGIN)
  }

  const handleSelectRoleConfirm = () => {
    setIsSelectRoleModalOpen(false)

    if (selectedRole === ROLE.DOCTOR) {
      setIsResetPasswordModalOpen(true)
    } else {
      setIsAccountRecoveryMode(true)
    }
  }

  const handleCloseResetPasswordModal = (isOpen: boolean) => {
    setIsResetPasswordModalOpen(isOpen)
    router.push(PAGE_URL.LOGIN)
  }

  if (!isAccountRecoveryMode) {
    return (
      <div>
        <SelectRoleModal
          open={isSelectRoleModalOpen}
          onOpenChange={handleCloseSelectRoleModal}
          onSelectRole={onSelectRole}
          onButtonClick={handleSelectRoleConfirm}
        />
        <ResetPasswordModal
          open={isResetPasswordModalOpen}
          onOpenChange={handleCloseResetPasswordModal}
          isDoctor={selectedRole === ROLE.DOCTOR ? true : false}
        />
      </div>
    )
  }

  return (
    <AccountInformationFormLayout
      label="Account Recovery"
      withBanner={false}
      withBackButton={true}>
      {getVerificationStep(verifyAccountStep)}
    </AccountInformationFormLayout>
  )
}

AccountRecoveryPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AccountRecoveryPage
