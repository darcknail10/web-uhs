/*
 * Created Date: January 17th 2025, 12:36:33 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 3rd 2025, 11:42:10 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import ContentContainer from '@/components/layouts/ContentContainer'
import SearchHMOList from '@/components/layouts/hmos/SearchHMOsList'
import SearchBar from '@/components/ui/input/SearchBar'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import HMOBanner from '@/public/images/hmo-banner.png'
import { getHmoList, searchHmoByName } from '@/services/hmoService'
import { DIRECTORY_LIST } from '@/utils/fixtures'

const formatResult = (data: GetHMOListResponseType[]): HmoType[] =>
  data.map(item => ({
    insuranceCode: item.insuranceCode,
    name: item.insuranceName,
    shortName: item.insuranceCode, // TODO: replace this later when short name is available
  }))

const HMOPage: FC = (): ReactNode => {
  const [searchValue, setSearchValue] = useState<string>('')
  const [hmos, setHmos] = useState<HmoType[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await getHmoList()
      setHmos(formatResult(data))
    }
    fetchData()
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      const data = await searchHmoByName(searchValue)
      setHmos(formatResult(data))
    }
    fetchData()
  }, [searchValue])

  const handleSearch = (value: string) => {
    setSearchValue(value)
  }

  return (
    <ContentContainer
      title={DIRECTORY_LIST.HMOS}
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3">
      <Image src={HMOBanner} alt="hmo-banner" />
      <SearchBar className="w-full" onSearch={handleSearch} />
      {hmos.length ? <SearchHMOList data={hmos} /> : <NoSearchResults />}
    </ContentContainer>
  )
}

export default HMOPage
