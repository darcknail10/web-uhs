/*
 * Created Date: May 23rd 2025, 3:27:50 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 9th 2025, 10:12:50 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { Card, CardContent } from '@/components/ui/card'
import { capitalize } from '@/utils/stringHelper'

interface IMedicalRecordsRequestCardProps {
  request: MedicalRecordsOrders
}

const MedicalRecordsRequestCard: React.FC<IMedicalRecordsRequestCardProps> = ({
  request,
}) => (
  <Card className="no-hover-card">
    <CardContent className="card-content">
      <div className="text-xs">
        <div className="grid grid-cols-3 gap-3 font-semibold mb-2">
          <p className="bodysub-regular">Account #</p>
          <p className="bodysub-regular">Document Name</p>
          <p className="bodysub-regular">Status</p>
        </div>
      </div>

      {request.medicalRecordOrders.map((order, index) => (
        <div key={index} className="grid grid-cols-3 gap-3 mb-1">
          <p className="bodysub-regular">
            {index === 0 ? request.accountNo : ''}
          </p>
          <p className="bodysub-regular">
            {order.medicalRecordTypeDescription}
          </p>
          <p className="bodysub-regular">
            {index === 0
              ? capitalize(request.orderAccountStatusDescription)
              : ''}
          </p>
        </div>
      ))}
    </CardContent>
  </Card>
)

export default MedicalRecordsRequestCard
