/*
 * Created Date: January 13th 2025, 10:26:26 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 26th 2025, 7:01:00 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'

interface IContactItemProps {
  name: string
  contactDisplay: string
}

const branches: IContactItemProps[] = [
  {
    name: 'Mandaue IT HelpDesk Hotline',
    contactDisplay: '8888',
  },
  {
    name: 'Cebu IT HelpDesk Hotline',
    contactDisplay: '73537',
  },
  {
    name: 'Email Address',
    contactDisplay: 'it_service_operations@chonghua.com.ph',
  },
]

const ItHelpDeskContact: React.FC = (): ReactNode => {
  const getContactItem = (name: string, contact: string, index: number) => (
    <div className="flex flex-row items-center" key={`branch-contact-${index}`}>
      <p className="bodysub-regular w-1/3">{`${name}`}</p>
      <p className="contact bodysub-regular text-primary w-2/3">
        <span className="bodysub-regular text-textPrimary mx-1">:</span>
        {contact}
      </p>
    </div>
  )

  return (
    <>
      <div className="flex flex-col justify-center gap-2">
        {branches.map((branch, index) =>
          getContactItem(branch.name, branch.contactDisplay, index),
        )}
      </div>
    </>
  )
}

export default ItHelpDeskContact
