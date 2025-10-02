/*
 * Created Date: December 11th 2024, 12:41:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 29th 2025, 11:10:58 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { ReactNode } from 'react'
import Image from 'next/image'
import OnlineDoctor from '@/public/images/online-doctor.svg'
import useAuthStore from '@/state/useAuthStore'
import { getGreeting } from '@/utils/datetimeHelper'

interface IWelcomeUserBanner {
  customGreeting?: string
}
const WelcomeUserBanner: React.FC<IWelcomeUserBanner> = ({
  customGreeting,
}): ReactNode => {
  const currentUser = useAuthStore(state => state.user)
  const name = currentUser?.firstName || 'user'

  const greetingMessage = `${customGreeting ?? getGreeting()}, ${name}!`

  return (
    <div className="flex flex-row justify-between items-center w-full rounded-2xl bg-gradient-to-r from-primary-600 to-white to-90% pl-8 pr-16 py-5">
      <Image src={OnlineDoctor} alt="" height={162} />
      <h2 className="font-poppins-bold text-[25px] text-primary">{`${greetingMessage}`}</h2>
    </div>
  )
}

export default WelcomeUserBanner
