/*
 * Created Date: January 9th 2025, 2:17:06 pm
 * Author: Kirby Lopez
 * Last Modified: March 17th 2025, 12:21:28 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode } from 'react'

type FullScreenLayoutProps = {
  children: ReactNode
}

const FullScreenLayout: React.FC<FullScreenLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <main>{children}</main>
    </div>
  )
}

export default FullScreenLayout
