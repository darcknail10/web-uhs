/*
 * Created Date: January 17th 2025, 9:57:37 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 29th 2025, 9:28:10 pm
 * Modified By: <Neil Aaron James Reyes> (nreyes@yondu.com)
 */

import { FC, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import SelfServiceCard from '@/components/ui/card/SelfServiceCard'
import HospitalIcon from '@/public/icons/self-service/hospital.svg'
import { PAGE_URL } from '@/utils/fixtures'

const servicesList = [
  {
    title: 'Outpatient Diagnostics',
    description:
      'Services such as check-ups, lab tests, physical therapy, imaging, etc.',
    path: 'outpatient-diagnostics',
    icon: HospitalIcon,
  },
]

const DiagnosticsAndProceduresPage: FC = () => {
  const router: NextRouter = useRouter()
  const [showPrompt, setShowPrompt] = useState<boolean>(true)

  const handleContinue = () => {
    setShowPrompt(false)
  }

  const handleCancel = () => {
    router.replace(`${PAGE_URL.SELF_SERVICE}/hospital-services`)
  }

  const navigateTo = (path: string) => (): void => {
    router.push(`${PAGE_URL.DIAGNOSTICS_AND_PROCEDURES}/${path}`)
  }

  return (
    <>
      {showPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md w-full">
            <h2 className="text-lg font-semibold mb-3">Hi There!</h2>
            <p className="text-sm mb-6">
              Thanks for choosing to book with us. Just a quick heads-up: at the
              moment, Senior Citizen, PWD and other special discounts can only
              be applied when booking <span className="font-bold">ONSITE.</span>
            </p>
            <p className="text-sm mb-6">
              We&apos;d be happy to assist you in{' '}
              <span className="italic">person</span> so you can take full
              advantage of these offers.
            </p>
            <p className="text-sm mb-6">
              If you&apos;d prefer to proceed with a regular online booking,
              simply click &quot;PROCEED&quot;. We look forward to welcoming
              you!
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleContinue}
                className="w-full px-4 py-2 text-lg font-semibold rounded-md bg-green-600 text-white hover:bg-green-700">
                Proceed
              </button>
              <button
                onClick={handleCancel}
                className="w-full px-4 py-2 text-lg font-semibold rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {!showPrompt && (
        <ContentContainer
          title="Diagnostics and Procedures"
          className="max-w-[960px]"
          hasTitleButton={false}
          contentClassName="px-6 pt-4 pb-9 gap-3">
          <div className="h6-regular text-grey-500">
            Access Outpatient Diagnostics, Ambulatory Services, or Drive-thru
            Services.
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5">
            {servicesList.map((item, index: number) => (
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
      )}
    </>
  )
}

export default DiagnosticsAndProceduresPage
