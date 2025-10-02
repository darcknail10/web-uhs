import React, { ReactNode } from 'react'
import Image from 'next/image'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import CHHLogo from '@/components/ui/custom/CHHLogo'
import ToolIcon from '@/public/images/tool_icon.svg'
import { CHH_HOSPITAL } from '@/utils/fixtures'

const MaintenancePage: NextPageWithLayout = (): ReactNode => {
  return (
    <div className="min-h-screen px-4 flex items-center justify-center">
      <div className="mtnc-main-container">
        <div className="mtnc-gap-1">
          <CHHLogo width={356} height={106} />
        </div>

        <div className="mtnc-gap-1">
          <Image
            alt="Tool Icon"
            src={ToolIcon}
            className="pl-5"
            width={60}
            height={60}
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            System Maintenance
          </h1>
          <p className="text-lg sm:text-xl font-semibold leading-snug">
            We are currently performing scheduled maintenance activities to
            improve our services.
          </p>
        </div>

        <div className="space-y-2 h6-size sm:text-lg font-normal">
          <p className="h6-size">
            You have been automatically logged out for security purposes.
          </p>
          <p className="h6-size">
            We apologize for the inconvenience. Please try again later.
          </p>
        </div>

        <div className="bodysub-size mtnc-text-gray leading-relaxed space-y-2">
          <p className="ml-1 bodysub-size mtnc-gap-1">
            If you need immediate assistance, you may call us:
          </p>
          <div className="mtnc-gap-1">
            <p className="mr-6">
              {`${CHH_HOSPITAL.CEBU} : `}
              <span className="mtnc-text-link">&#43;63 (32) 255–8000</span>
            </p>
            <p>
              {`${CHH_HOSPITAL.MANDAUE} : `}
              <span className="mtnc-text-link">&#43;63 (32) 233–8000</span>
            </p>
          </div>
        </div>

        <div className="bodysub-size mtnc-gap-1 text-gray-800 leading-relaxed space-y-1">
          <p>
            {'Or, you may send us a message through our Facebook page at '}
            <span className="mtnc-text-link">Chong Hua Hospital</span>. Our
            customer Service Representative is available to assist you from
            Monday to Saturday between 7AM-9PM.
          </p>
        </div>

        <footer className="bodysub-size text-400 pt-4">
          &#169; {new Date().getFullYear()} Chong Hua Hospital. All rights
          reserved.
        </footer>
      </div>
    </div>
  )
}

MaintenancePage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default MaintenancePage
