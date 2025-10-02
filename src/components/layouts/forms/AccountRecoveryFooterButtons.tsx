/*
 * Created Date: January 13th 2025, 12:18:10 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:50:06 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import BackButton from '@/components/ui/button/BackButton'
import SubmitButton from '@/components/ui/button/SubmitButton'

interface IAccountRecoveryFooterButtonsProps {
  isConfirmButtonDisabled?: boolean
  onConfirmLabel?: string
  onBackClick: VoidFunctionType
}

const AccountRecoveryFooterButtons: React.FC<
  IAccountRecoveryFooterButtonsProps
> = ({
  isConfirmButtonDisabled = false,
  onConfirmLabel = 'Next',
  onBackClick,
}: IAccountRecoveryFooterButtonsProps): ReactNode => (
  <div className="flex flex-row gap-3">
    <BackButton onClick={onBackClick} className="rounded-xl">
      Back
    </BackButton>
    <SubmitButton disabled={isConfirmButtonDisabled}>
      {onConfirmLabel}
    </SubmitButton>
  </div>
)

export default AccountRecoveryFooterButtons
