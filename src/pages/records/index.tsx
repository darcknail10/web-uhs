/*
 * Created Date: January 17th 2025, 1:48:22 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: July 3rd 2025, 5:52:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import { NextRouter, useRouter } from 'next/router'
import RecordsCard from '@/components/ui/card/RecordsCard'
import DocumentsIcon from '@/public/images/medical-records/documents-icon.svg'
import MedicalProfileIcon from '@/public/images/medical-records/medical-profile-icon.svg'
import PulseIcon from '@/public/images/medical-records/pulse.svg'
import { PAGE_URL } from '@/utils/fixtures'

const Records = () => {
  const router: NextRouter = useRouter()
  const medicalRecords = [
    {
      title: 'Diagnostics Results',
      path: 'records/diagnostics-result',
      params: '',
      description: 'Comprehensive insights for better decisions',
      icon: PulseIcon,
    },
    {
      title: 'eSOA',
      path: PAGE_URL.E_SOA,
      params: '',
      description:
        'Your electronic statement of account made simple and accessible',
      icon: DocumentsIcon,
    },
    {
      title: 'Medical Records',
      path: PAGE_URL.MEDICAL_RECORDS,
      params: '',
      description: 'Secure and organized access to your health history',
      icon: MedicalProfileIcon,
    },
  ]

  const onNavigateTo = (path: string) => (): void => {
    router.push(path)
  }

  return (
    <main className="pb-10 grid gap-4">
      <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
        <div className="w-full p-5 bg-white rounded-lg flex-col justify-start items-start gap-1 inline-flex">
          <div className="flex flex-row items-center px-4 py-2.5">
            <h2 className="text-textPrimary">Patient Records</h2>
          </div>
          <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
            <div className="grid grid-cols-3 gap-4">
              {medicalRecords.map((item, index) => (
                <RecordsCard
                  key={`${index}${item.title}`}
                  onClick={onNavigateTo(item.path)}
                  title={item.title}
                  description={item.description}
                  lowerRightIcon={item.icon}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Records
