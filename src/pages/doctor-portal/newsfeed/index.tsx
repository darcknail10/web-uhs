/*
 * Created Date: July 22nd 2025, 3:32:12 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 30th 2025, 1:33:53 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { ReactNode, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import NewsFeedCard from '@/components/ui/card/NewsFeedCard'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import SkeletonCardList from '@/components/ui/loader/SkeletonCardList'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import { getNewsFeedList } from '@/services/newsFeedService'

const NewsFeed: React.FC = (): ReactNode => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [data, setData] = useState<newsFeedDataType[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const response: GetNewsFeedListDataResponseType = await getNewsFeedList()
      setData(response.data)
      setIsLoading(false)
    }

    fetchData()
  }, [])

  if (isLoading) {
    return <SkeletonCardList />
  }

  return (
    <ContentContainer
      title="News Feed"
      hasTitleButton={false}
      className="content-container">
      <div className="w-full py-4">
        {data.length > 0 ? (
          <div className="flex flex-col gap-2">
            {data.map(item => (
              <NewsFeedCard
                key={item.id}
                title={item.title}
                image_url={item.image_url}
                short_description={item.content_short_description?.trim()}
                long_description={item.content_long_description?.trim()}
              />
            ))}
            <NothingFollows />
          </div>
        ) : (
          <NoSearchResults />
        )}
      </div>
    </ContentContainer>
  )
}

export default NewsFeed
