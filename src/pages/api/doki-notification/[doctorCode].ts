/*
 * Created Date: July 25th 2025, 9:09:43 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 31st 2025, 8:57:58 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { NextApiRequest, NextApiResponse } from 'next'
import { HttpStatusCode } from 'axios'
import { constants } from '@/lib/constants'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'GET') {
    try {
      const { doctorCode } = req.query
      const response = await fetch(
        `${constants.DOKI_NOTIF_URL}/recipient/${doctorCode}?page=1&limit=0`,
        {
          headers: {
            Authorization: req.headers?.authorization || '',
          },
        },
      )

      if (response.status === HttpStatusCode.Ok) {
        const { data } = await response.json()
        res.status(HttpStatusCode.Ok).json({ data })
      }

      res.status(response.status).send({ message: response.statusText })
    } catch (error) {
      console.error('Get DOKi Notifications Error:', error)
      res.status(HttpStatusCode.InternalServerError).json({ error })
    }
  }
}

export default handler
