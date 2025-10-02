/*
 * Created Date: January 17th 2025, 2:49:18 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 14th 2025, 12:46:17 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC } from 'react'
import { History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import BackNavigationButton from '@/components/ui/button/BackNavigationButton'
import { cn } from '@/lib/utils'

const ContentContainer: FC<IContentContainerProps> = ({
  children,
  className,
  title,
  onBack,
  onCustomBackClick,
  isBackHidden,
  isTitleHidden,
  contentClassName,
  hasTitleButton = true,
  titleButtonIcon = <History />,
  titleButtonLabel = 'History',
  onTitleButtonClick,
  hasSubtitle = false,
  subtitleContent,
  titleCustomButton,
}) => {
  return (
    <div className="flex justify-center">
      <div className={cn('flex flex-col w-full content-container', className)}>
        {!isBackHidden && (
          <BackNavigationButton
            onClick={onCustomBackClick ? onCustomBackClick : onBack}
          />
        )}
        {!isTitleHidden && (
          <div className="py-2.5">
            <div className="flex justify-between">
              <h5 className="h5-bold text-textPrimary">{title}</h5>
              {hasTitleButton && !titleCustomButton && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onTitleButtonClick}
                  className="appointment-btn !p-2 !border-0">
                  {titleButtonIcon}
                  {titleButtonLabel}
                </Button>
              )}
              {hasTitleButton && titleCustomButton && titleCustomButton}
            </div>
            {hasSubtitle && subtitleContent}
          </div>
        )}
        <div
          className={cn(
            'flex flex-col bg-white rounded-lg px-6 pt-4 pb-9 gap-3',
            contentClassName,
          )}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default ContentContainer
