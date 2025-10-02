/*
 * Created Date: January 17th 2025, 7:00:03 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 19th 2025, 12:10:30 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'

const HmoTag: FC<IHmoTagProps> = ({ hmo }) => {
  return (
    <div className="px-2 py-0.5 rounded-[4px] border border-[#848B9F] body-regular text-[#444c66] bg-grey-50">
      {hmo}
    </div>
  )
}

export default HmoTag
