/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Friday January 3rd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 1:21:16 pm
 * ---------------------------------------------
 */

import React, { FC } from 'react'
import { mergeClassNames } from '@/utils/twHelper'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '../tabs'

interface ITabViewProps {
  defaultValue: string
  tabItems: TabItemContentType[]
  tabsClassName?: string
  tabsListClassName?: string
  tabsTriggerClassName?: string
  tabsTriggerActiveClassName?: string
  tabsContentClassName?: string
}

const TabView: FC<ITabViewProps> = ({
  defaultValue,
  tabItems,
  tabsClassName,
  tabsListClassName,
  tabsTriggerClassName,
  tabsTriggerActiveClassName,
  tabsContentClassName,
}) => {
  if (!tabItems.length) return null

  return (
    <Tabs
      defaultValue={defaultValue}
      className={mergeClassNames('w-full', tabsClassName)}>
      <TabsList className={mergeClassNames('w-full', tabsListClassName)}>
        {tabItems.map(tabItem => (
          <TabsTrigger
            key={`profile-tab-trigger-${tabItem.value}`}
            value={tabItem.value}
            className={mergeClassNames(
              tabsTriggerClassName,
              tabsTriggerActiveClassName,
            )}>
            {tabItem.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabItems.map(tabItem => (
        <TabsContent
          key={`profile-tab-content-${tabItem.value}`}
          value={tabItem.value}
          className={tabsContentClassName}>
          {tabItem.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export default TabView
