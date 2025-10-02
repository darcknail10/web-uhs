/*
 * Created Date: February 6th 2025, 12:42:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 12:46:15 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import SupportContactDetails from '@/components/layouts/pharmacy/SupportContactDetails'

const ContactNote: React.FC = (): ReactNode => (
  <div className="flex flex-col gap-4">
    <p>
      Note: For any concerns to the above request details you may call us for
      further assistance.
    </p>
    <SupportContactDetails />
  </div>
)

export default ContactNote
