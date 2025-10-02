/*
 * Created Date: September 1st 2025, 11:19:27 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: September 1st 2025, 1:50:25 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import chhLogo from '@/public/icons/chh-header-logo-350x92.png'
import guidelineStepOne from '@/public/images/delete-profile/delete-profile-step_1.png'
import guidelineStepTwo from '@/public/images/delete-profile/delete-profile-step_2.png'
import guidelineStepThree from '@/public/images/delete-profile/delete-profile-step_3.png'
import guidelineStepFour from '@/public/images/delete-profile/delete-profile-step_4.png'

interface IDeleteProfilePageFormLayoutProps {
  label: string
}

const DeleteProfilePageFormLayout: React.FC<
  IDeleteProfilePageFormLayoutProps
> = ({ label }: IDeleteProfilePageFormLayoutProps): ReactNode => (
  <div className="flex justify-center px-8 py-14">
    <div className="flex flex-col w-full max-w-4xl gap-2">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center">
          <Image src={chhLogo} width={350} height={92.36} alt="CHH Logo" />
        </div>
        <div className="flex flex-col justify-start gap-4">
          <h5 className="justify-start text-[20px] text-black">{label}</h5>
          <p>
            You can delete your account by sending a request to{' '}
            <a
              href="mailto:it_service_operations@chonghua.com.ph"
              className="text-blue-600 underline hover:text-blue-800 whitespace-nowrap">
              it_service_operations@chonghua.com.ph
            </a>
            .
          </p>
          <p>Or you can follow these instructions:</p>
          <ol className="list-decimal pl-6 space-y-6">
            <li>
              <div className="guidlines-steps">
                <span>
                  From <strong>Home</strong>, click your{' '}
                  <strong>profile image</strong> on the top right of the screen.
                </span>
                <div>
                  <Image
                    src={guidelineStepOne}
                    height={350}
                    width={350}
                    alt=""
                  />
                </div>
              </div>
            </li>
            <li>
              <div className="guidlines-steps">
                <span>
                  On <strong>Account Details</strong>, click{' '}
                  <strong>Settings</strong>.
                </span>
                <div>
                  <Image
                    src={guidelineStepTwo}
                    height={350}
                    width={350}
                    alt=""
                  />
                </div>
              </div>
            </li>
            <li>
              <div className="guidlines-steps">
                <span>
                  Click <strong>Delete account</strong>, then click{' '}
                  <strong>Yes</strong> to confirm.
                </span>
                <div className="flex flex-row">
                  <Image
                    src={guidelineStepThree}
                    height={350}
                    width={350}
                    alt=""
                  />
                  <Image
                    src={guidelineStepFour}
                    height={350}
                    width={350}
                    alt=""
                  />
                </div>
              </div>
            </li>
            <li>Your account is now deleted.</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
)

export default DeleteProfilePageFormLayout
