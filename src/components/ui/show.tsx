/*
 * Created Date: February 10th 2025, 10:16:31 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 10th 2025, 10:22:40 am
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */
import React from 'react'

type PropsType = {
  isVisible: boolean
  children: React.ReactNode
}

const Show = ({ isVisible, children }: PropsType): React.ReactNode | null => {
  if (!isVisible) {
    return null
  }

  return children
}

export default Show
