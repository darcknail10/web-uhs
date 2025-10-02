/*
 * Created Date: May 8th 2025, 2:45:30 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 8th 2025, 2:50:36 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import CHHContact from '@/components/ui/custom/CHHContact'

const ContactDetails: React.FC = (): ReactNode => (
  <div className="flex flex-col gap-3 p-4 border border-black">
    <p className="bodysub-regular">
      Note: For any concerns to the above request details you may call us for
      further assistance.
    </p>
    <CHHContact />
  </div>
)

export default ContactDetails
