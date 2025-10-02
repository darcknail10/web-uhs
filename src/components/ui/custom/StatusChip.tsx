/*
 * Created Date: July 14th 2025, 1:16:45 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 12th 2025, 3:18:55 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'
import { FINAL_DX_MED_CERT_STATUS, getStatusFromCode } from '@/fixtures/doki'

interface IStatusChipProps {
  status: string
  rework_dx_flg: string
}

const StatusChip: React.FC<IStatusChipProps> = ({
  status,
  rework_dx_flg,
}: IStatusChipProps): ReactNode => {
  return (
    <div className="flex flex-row gap-2">
      {rework_dx_flg && (
        <div
          className={clsx('status-chip', {
            'bg-statusBackground-REW text-white': rework_dx_flg === 'W',
            'bg-statusBackground-REV text-black': rework_dx_flg === 'V',
          })}>
          {getStatusFromCode(rework_dx_flg === 'W' ? 'REW' : 'REV')}
        </div>
      )}
      <div
        className={clsx('status-chip', {
          'bg-statusBackground-FA text-white': [
            FINAL_DX_MED_CERT_STATUS.FOR_APPROVAL,
            FINAL_DX_MED_CERT_STATUS.FOR_REVISION,
            FINAL_DX_MED_CERT_STATUS.DOKI_APPROVED,
            FINAL_DX_MED_CERT_STATUS.RESI_APPROVED,
          ].includes(status),
          'bg-statusBackground-FR text-white':
            status === FINAL_DX_MED_CERT_STATUS.FOR_REVISION,
        })}>
        {getStatusFromCode(status)}
      </div>
    </div>
  )
}

export default StatusChip
