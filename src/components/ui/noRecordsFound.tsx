/*
 * Created Date: January 26th 2025, 7:06:14 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 5th 2025, 11:37:15 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { Button } from '@/components/ui/button'
import FileError from '@/public/images/medical-records/broken-files.svg'
import { PAGE_URL } from '@/utils/fixtures'

interface IProps {
  title: string
  description?: string
  useHomeBtn?: boolean
}

const NoMedicalRecords = ({
  title,
  description,
  useHomeBtn = false,
}: IProps) => {
  const router: NextRouter = useRouter()

  return (
    <div className="flex justify-center items-center min-h-[646px]">
      <div className="flex w-full flex-col gap-4 p-4 justify-center items-center">
        <Image src={FileError} alt="No Records" width={120} height={120} />
        <h6 className="h6-bold text-grey-500">{title}</h6>
        {description ? (
          <p className="bodysub-regular text-grey-500">{description}</p>
        ) : null}
        {useHomeBtn && (
          <Button
            variant="outline"
            size="sm"
            className="appointment-btn w-3/12"
            onClick={() => router.push(PAGE_URL.HOME)}>
            Back to Home
          </Button>
        )}
      </div>
    </div>
  )
}

export default NoMedicalRecords
