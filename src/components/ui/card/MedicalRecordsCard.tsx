/*
 * Created Date: January 21st 2025, 2:12:21 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: April 25th 2025, 4:16:37 pm
 * Modified By: <Neil Aaron James Reyes> (nreyes@yondu.com)
 */
import { ReactNode } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

interface IProps {
  accountNo: number | string
  site: string
  dateOfDischarge: string
  rightIcon: string
  onClick?: () => void
}

const MedicalRecordsCard: React.FC<IProps> = ({
  accountNo,
  site,
  dateOfDischarge,
  rightIcon,
  onClick,
}: IProps): ReactNode => (
  <Card
    onClick={onClick}
    className="flex justify-between min-h-[180px] md:min-h-[150px] lg:min-h-[100px]">
    <CardContent className="w-9/12 p-4">
      <div className="text-sm">Account No.</div>
      <strong className="font-extraBold mb-1 text-sm">{accountNo}</strong>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>Site</div>
        <div>Date of Discharge</div>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm font-bold">
        <div>{site}</div>
        <div>
          {dateOfDischarge && dateOfDischarge !== 'N/A'
            ? formatDateTime(
                new Date(dateOfDischarge),
                DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
              )
            : dateOfDischarge}
        </div>
      </div>
    </CardContent>
    <Image className="mr-5" height={50} width={50} src={rightIcon} alt="icon" />
  </Card>
)

export default MedicalRecordsCard
