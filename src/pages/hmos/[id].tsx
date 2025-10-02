/*
 * Created Date: January 17th 2025, 4:26:15 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 24th 2025, 4:45:45 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import HMOBanner from '@/public/images/hmo-banner.png'
import { searchDoctorsByHmo } from '@/services/hmoService'

interface IHmoInfoListProps {
  title: string
  list: string[]
}

const HmoInfoList: React.FC<IHmoInfoListProps> = ({
  title,
  list,
}: IHmoInfoListProps): ReactNode => {
  const renderList = (items: string[]) => (
    <ul className="hmo-ul">
      {items.map(item => (
        <li className="body-regular" key={item}>
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="flex flex-col gap-2">
      <h6 className="h6-bold">{title}</h6>
      {list?.length ? renderList(list) : '-'}
    </div>
  )
}

const HmoDetailsPage: React.FC = () => {
  const router: NextRouter = useRouter()
  const [doctors, setDoctors] = useState<string[]>([])
  const [sites, setSites] = useState<string[]>([])
  const { id, name } = router.query

  useEffect(() => {
    const fetchData = async (id: string) => {
      const { doctorsList, sites } = await searchDoctorsByHmo(id)
      setDoctors([...doctorsList])
      setSites([...sites])
    }

    if (id) {
      fetchData(id as string)
    }
  }, [id, name])

  return (
    <ContentContainer
      title="Accredited HMO's & Insurance"
      hasTitleButton={false}
      className="max-w-[560px]"
      contentClassName="p-4 pb-7 rounded-none">
      <Image src={HMOBanner} alt="hmo-banner" />
      <h3 className="content-title">{(name as string)?.toUpperCase() || ''}</h3>
      <HmoInfoList title="Site" list={sites} />
      <HmoInfoList title="List of Accredited Doctors" list={doctors} />
    </ContentContainer>
  )
}

export default HmoDetailsPage
