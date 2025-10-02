/*
 * Created Date: July 22nd 2025, 10:17:41 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 13th 2025, 3:11:54 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import HelpButtonCard from '@/components/ui/card/HelpButtonCard'
import NothingFollows from '@/components/ui/custom/NothingFollows'
import HelpModal from '@/components/ui/modal/HelpModal'
import { DOCTOR_PORTAL_URL, DOCTOR_SIDEBAR_OPTION } from '@/fixtures/doki'

const HelpPage: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const [open, setOpen] = useState(false)

  const handleHelp = () => {
    setOpen(true)
  }

  return (
    <ContentContainer
      title={DOCTOR_SIDEBAR_OPTION.HELP}
      hasTitleButton={false}
      className="content-container"
      contentClassName="pt-8"
      onCustomBackClick={() => router.replace(DOCTOR_PORTAL_URL.HOME)}>
      <HelpButtonCard
        label="How to approve Final Diagnosis & Medical Certificate?"
        onClick={handleHelp}
      />
      <NothingFollows />
      <HelpModal open={open} onClose={setOpen} />
    </ContentContainer>
  )
}

export default HelpPage
