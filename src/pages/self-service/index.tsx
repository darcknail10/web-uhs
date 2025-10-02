/*
 * Created Date: January 17th 2025, 9:57:37 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:42:13 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { FC } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import SelfServiceCard from '@/components/ui/card/SelfServiceCard'
import InPatientIcon from '@/public/icons/self-service/in-patient.svg'
import SelfServiceBanner from '@/public/images/self-service-banner.png'
import { PAGE_URL } from '@/utils/fixtures'

const SelfServicePage: FC = () => {
  const router: NextRouter = useRouter()
  const services = [
    {
      title: 'Hospital Services',
      description:
        'Experience world-class care at our hospital, always ready for you.',
      path: PAGE_URL.HOSPITAL_SERVICES,
      icon: InPatientIcon,
    },
  ]

  const navigateTo = (path: string) => (): void => {
    router.push(path)
  }

  return (
    <ContentContainer
      isBackHidden
      isTitleHidden
      hasTitleButton={false}
      className="content-container"
      contentClassName="px-6 pt-4 pb-9 gap-3">
      <Image src={SelfServiceBanner} alt="self-service-banner" />
      <h5 className="h5-bold text-textPrimary py-2.5">Self-Service</h5>
      <div className="h6-regular text-grey-500">
        Your health, just a click away – access hospital services, medications,
        and consultations anytime.
      </div>
      <div className="grid grid-cols-2 gap-3 mt-5">
        {services.map((item, index: number) => (
          <SelfServiceCard
            key={`${index}${item.title}`}
            onClick={navigateTo(item.path)}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </ContentContainer>
  )
}

export default SelfServicePage
