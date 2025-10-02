/*
 * Created Date: January 16th 2025, 4:21:21 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:36:19 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { Button } from '@/components/ui/button'
import DirectoryCard from '@/components/ui/card/DirectoryCard'
import BookFilledIcon from '@/public/icons/book-filled.svg'
import { DIRECTORY_LIST, PAGE_URL } from '@/utils/fixtures'

const DirectoryAndFAQs: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()

  const infoList: IDirectoryCardProps[] = [
    {
      label: DIRECTORY_LIST.DIAGNOSTICS,
      description:
        'Access a wide range of diagnostic tests and services for your health needs.',
      onButtonClick: () => router.push(PAGE_URL.DIAGNOSTICS),
    },
    {
      label: DIRECTORY_LIST.DOCTORS,
      description:
        'Meet our experienced specialists ready to provide expert care and advice. ',
      onButtonClick: () => router.push(PAGE_URL.DOCTORS),
    },
    {
      label: DIRECTORY_LIST.HMOS,
      description:
        'Comprehensive care solutions for corporate and HMO accounts.',
      onButtonClick: () => router.push(PAGE_URL.HMOS),
    },
    {
      label: DIRECTORY_LIST.ROOMS,
      description:
        'Explore our convenient and well-equipped rooms for your treatment and care.',
      onButtonClick: () => router.push(PAGE_URL.ROOMS),
    },
  ]

  return (
    <div className="w-1/2">
      <h5 className="h5-bold">Directory and FAQs</h5>
      <div className="grid grid-cols-2 gap-3 mt-5">
        {infoList.map((item: IDirectoryCardProps, index: number) => (
          <DirectoryCard
            key={`directory-card-${index}`}
            label={item.label}
            description={item.description}
            onButtonClick={item.onButtonClick}
          />
        ))}
        <Button
          className="col-span-2 flex flex-row gap-3 mt-6 w-full h-[48px]"
          variant="outline"
          onClick={() => router.push(PAGE_URL.FAQS)}>
          <div>
            <Image src={BookFilledIcon} alt="" />
          </div>
          <h4 className="h6-bold normal-case text-primaryIcon">
            View our FAQs
          </h4>
        </Button>
      </div>
    </div>
  )
}

export default DirectoryAndFAQs
