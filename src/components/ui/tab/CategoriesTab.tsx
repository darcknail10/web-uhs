/*
 * Created Date: January 2nd 2025, 3:52:34 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:11:30 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface ICategoriesTabProps {
  defaultValue: string
  tabItems: ITabListItem[]
}

const CategoriesTab: React.FC<ICategoriesTabProps> = ({
  defaultValue,
  tabItems,
}: ICategoriesTabProps): ReactNode => (
  <Tabs defaultValue={defaultValue} className="w-full">
    <TabsList className="service-tab-list">
      {tabItems.map((item: IItem, index: number) => (
        <TabsTrigger key={`service-tab-${index}`} value={item.value}>
          {item.label}
        </TabsTrigger>
      ))}
    </TabsList>
    {tabItems.map((item: ITabListItem, index: number) => (
      <TabsContent key={`service-tab-content-${index}`} value={item.value}>
        {item.content}
      </TabsContent>
    ))}
  </Tabs>
)

export default CategoriesTab
