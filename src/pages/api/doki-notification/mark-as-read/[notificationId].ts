/*
 * Created Date: July 31st 2025, 8:30:36 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 31st 2025, 9:04:52 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { NextApiRequest, NextApiResponse } from 'next'
import { HttpStatusCode } from 'axios'
import { NOTIFICATION_STATUS } from '@/fixtures/doki'
import { constants } from '@/lib/constants'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { method, query } = req

  if (method === 'PATCH') {
    try {
      const { notificationId } = query
      const response = await fetch(`${constants.DOKI_NOTIF_URL}`, {
        method,
        headers: {
          Authorization: req.headers?.authorization || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          notificationId,
          status: NOTIFICATION_STATUS.READ,
        }),
      })

      if (response.status === HttpStatusCode.Ok) {
        const { data } = await response.json()
        res.status(HttpStatusCode.Ok).json({ data })
      }

      res.status(response.status).send({ message: response.statusText })
    } catch (error) {
      console.error('Update DOKi Notifications Error:', error)
      res.status(HttpStatusCode.InternalServerError).json({ error })
    }
  }
}

export default handler
