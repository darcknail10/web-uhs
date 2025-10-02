import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import EmptyNotificationListIcon from '@/public/images/empty-notification-list.svg'
import { PAGE_URL } from '@/utils/fixtures'

import { Button } from '../button'

const NotificationEmptyState = () => {
  const router: NextRouter = useRouter()
  return (
    <div className="flex flex-col w-full items-center gap-3 py-4">
      <Image
        src={EmptyNotificationListIcon}
        alt="Empty List Icon"
        width={120}
        height={120}
        priority
      />

      <h3 className="text-grey-500">No new notifications</h3>
      <p className="text-xs text-gray-500">
        Check this section to stay updated with the latest reminders,
        announcements, and pharmacy updates.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="appointment-btn"
        onClick={() => router.push(PAGE_URL.SELF_SERVICE)}>
        Explore Services
      </Button>
    </div>
  )
}

export default NotificationEmptyState
