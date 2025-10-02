/*
 * Created Date: May 8th 2025, 2:51:50 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 8th 2025, 2:54:25 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import ContactDetails from '@/components/ui/custom/ContactDetails'

const ContactDetailsCard: React.FC = (): ReactNode => (
  <Card className="no-hover-card">
    <CardContent className="card-content">
      <ContactDetails />
    </CardContent>
  </Card>
)

export default ContactDetailsCard
