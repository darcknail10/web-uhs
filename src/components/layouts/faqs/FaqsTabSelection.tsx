/*
 * Created Date: January 17th 2025, 12:52:59 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 25th 2025, 1:04:56 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { FC } from 'react'
import TabBadge from '@/components/ui/badge/TabBadge'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

const FaqsTabSelection: FC<IFaqsTabSelectionProps> = ({
  tabs,
  selectedTab,
  onSelectTab,
}) => {
  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex space-x-4 pb-2">
        {tabs.map((tab: string) => (
          <TabBadge
            key={`${tab}-badge`}
            tabName={tab}
            isSelected={selectedTab === tab}
            onClick={() => onSelectTab(tab)}
          />
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export default FaqsTabSelection
