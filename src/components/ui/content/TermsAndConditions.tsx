/*
 * Created Date: January 15th 2025, 6:26:46 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 30th 2025, 2:12:28 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import { Button } from '@/components/ui/button'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import TermsAndConditionsContent from '@/components/ui/content/TermsAndConditionsContent'
import CHHBanner from '@/components/ui/custom/CHHBanner'
import { PAGE_HEADER } from '@/utils/fixtures'

const TermsAndConditions: FC<ITermsAndConditionsProps> = ({
  onBack,
  showButtons,
  onAccept = () => {},
  onDecline = () => {},
}) => {
  const renderButton = (
    variant: 'default' | 'destructive',
    label: string,
    onClick: VoidFunctionType,
  ) => {
    return (
      <Button
        size="lg"
        variant={variant}
        className="flex-1 normal-case h6-bold rounded-xl"
        onClick={onClick}>
        {label}
      </Button>
    )
  }

  return (
    <div className="flex flex-1 p-6 overflow-auto justify-center">
      <div className="flex flex-col w-full max-w-xl gap-2">
        <BackNavigationButton onClick={onBack} />
        <div className="flex flex-col gap-4">
          <CHHBanner width={202} height={51} />
          <h2 className=" text-black text-[25px] p-2.5">
            {PAGE_HEADER.TERMS_AND_CONDITIONS}
          </h2>
        </div>
        <div className="flex flex-col bg-white p-5 rounded-lg gap-5">
          <TermsAndConditionsContent />
          {showButtons && (
            <div className="flex flex-row gap-2">
              {renderButton('default', 'Accept', onAccept)}
              {renderButton('destructive', 'Decline', onDecline)}
            </div>
          )}
        </div>
        {showButtons && <div className="flex-1 h-10 pb-6"></div>}
      </div>
    </div>
  )
}

export default TermsAndConditions
