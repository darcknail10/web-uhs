/*
 * Created Date: February 5th 2025, 5:30:30 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: March 11th 2025, 2:10:53 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import SupportCenterModal from '@/components/ui/modal/SupportCenterModal'

import { Card, CardContent } from '../card'

const SupportCenterCard = (): ReactNode => {
  const [isSupportCenterModalOpen, setIsSupportCenterModalOpen] =
    useState<boolean>(false)

  const showModal = (): void => {
    setIsSupportCenterModalOpen(true)
  }

  return (
    <>
      <Card className="hover:text-textPrimary hover:border-disabled">
        <CardContent className="card-content h-full" onClick={showModal}>
          <div className="flex flex-col gap-1 text-xs">
            <h6 className="h6-bold">Support Center</h6>
            <div className="flex justify-between">
              <p className="col-span-1">Contact Pharmacy</p>
              <ChevronRight />
            </div>
          </div>
        </CardContent>
      </Card>
      <SupportCenterModal
        open={isSupportCenterModalOpen}
        onOpenChange={setIsSupportCenterModalOpen}
      />
    </>
  )
}

export default SupportCenterCard
