/*
 * Created Date: January 16th 2025, 8:14:51 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 16th 2025, 8:15:11 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React from 'react'

import StyledToaster from './StyledToaster'

const FullScreenToaster = () => {
  return (
    <StyledToaster
      toasterStyle={{ width: 'auto', maxWidth: 'auto', minWidth: '300px' }}
    />
  )
}

export default FullScreenToaster
