/*
 * Created Date: January 13th 2025, 10:26:26 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 20th 2025, 1:53:36 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { CHH_HOSPITAL } from '@/utils/fixtures'

interface IContactItemProps {
  name: string
  contactHref: string
  contactDisplay: string
}
interface ICHHContactProps {
  isTwoColumns?: boolean
}

const branches: IContactItemProps[] = [
  {
    name: CHH_HOSPITAL.CEBU,
    contactHref: 'tel:+63322558000',
    contactDisplay: '+63 (32) 255-8000',
  },
  {
    name: CHH_HOSPITAL.MANDAUE,
    contactHref: 'tel:+63322338000',
    contactDisplay: '+63 (32) 233-8000',
  },
]

const CHHContact: React.FC<ICHHContactProps> = ({
  isTwoColumns = false,
}: ICHHContactProps): ReactNode => {
  const getContactItem = (
    name: string,
    href: string,
    contact: string,
    index: number,
  ) => (
    <div
      className={cn('flex flex-col', isTwoColumns && 'w-2/4')}
      key={`branch-contact-${index}`}>
      <p className="bodysub-regular">{`${name} :`}</p>
      <div className={!isTwoColumns ? 'pl-3' : undefined}>
        <Link className="contact bodysub-regular" href={href}>
          {contact}
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <div className={isTwoColumns ? 'flex flex-row' : 'flex flex-col'}>
        {branches.map((branch, index) =>
          getContactItem(
            branch.name,
            branch.contactHref,
            branch.contactDisplay,
            index,
          ),
        )}
      </div>

      <p className="bodysub-regular">
        Or, you may send us a message through our Facebook page at{' '}
        <Link
          className="contact"
          href="https://www.facebook.com/ChongHuaHospital"
          target="_blank">
          Chong Hua Hospital
        </Link>
        . Our Customer Service Representative is available to assist you from
        Monday to Saturday between 7AM-9PM.
      </p>
    </>
  )
}

export default CHHContact
