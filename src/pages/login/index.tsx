/*
 * Created Date: January 9th 2025, 2:27:37 pm
 * Author: Kirby Lopez
 * Last Modified: January 20th 2025, 7:56:13 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import LoginForm from '@/components/forms/LoginForm'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import ComputerLogin from '@/public/images/computer-login.svg'

const LoginPage: NextPageWithLayout = (): ReactNode => {
  return (
    <div className="grid grid-cols-2">
      <div className="col-span-1 flex bg-card min-h-screen justify-center items-center px-20 py-2.5">
        <LoginForm />
      </div>
      <div className="col-span-1 flex justify-center items-center">
        <div className="relative w-4/5 h-1/2 px-20">
          <Link href="/register">
            <Image
              src={ComputerLogin}
              alt="computer-login"
              priority
              layout="fill"
              objectFit="contain"
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

LoginPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default LoginPage
