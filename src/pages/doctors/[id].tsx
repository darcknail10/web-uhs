/*
 * Created Date: January 17th 2025, 6:08:44 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 5th 2025, 11:40:43 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DoctorProfileInfo from '@/components/layouts/doctors/DoctorProfileInfo'

const DoctorProfilePage = () => {
  const router: NextRouter = useRouter()
  const id: string = router.query.id as string

  return (
    <ContentContainer
      title="Our Doctors"
      hasTitleButton={false}
      className="max-w-[560px]"
      contentClassName="p-4 pb-7 gap-4 rounded-none">
      <DoctorProfileInfo doctorCode={id} />
    </ContentContainer>
  )
}

export default DoctorProfilePage
