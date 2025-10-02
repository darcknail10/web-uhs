/*
 * Created Date: January 10th 2025, 2:13:35 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 24th 2025, 2:40:48 pm
 * Modified By: Cathrina Esquejo (cesquejo@yondu.com)
 */

import { ReactNode } from 'react'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import CHHBanner from '@/components/ui/custom/CHHBanner'

interface IAccountInformationFormLayoutProps {
  label: string
  children: ReactNode
  withBanner?: boolean
  withBackButton?: boolean
}

const AccountInformationFormLayout: React.FC<
  IAccountInformationFormLayoutProps
> = ({
  label,
  children,
  withBanner = true,
  withBackButton = false,
}: IAccountInformationFormLayoutProps): ReactNode => (
  <div className="flex justify-center px-8 py-14">
    <div className="flex flex-col w-full max-w-3xl gap-2">
      <div className="flex flex-col gap-4">
        {withBackButton ? <BackNavigationButton /> : undefined}
        {withBanner ? <CHHBanner width={202} height={51} /> : undefined}
        <h2 className="text-[25px] text-black p-2.5">{label}</h2>
      </div>
      {children}
    </div>
  </div>
)

export default AccountInformationFormLayout
