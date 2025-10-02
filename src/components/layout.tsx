/*
 * Created Date: December 19th 2024, 11:50:00 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 26th 2025, 1:43:15 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */
import SiteHeader from '@/components/layouts/header/SiteHeader'
import Sidebar from '@/components/layouts/sidebar'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="grid grid-rows-[106px_1fr] min-w-[720px] h-screen min-h-screen">
      <SiteHeader />
      <div className="grid grid-cols-[246px_1fr]">
        <Sidebar />
        <div className="relative overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  )
}
