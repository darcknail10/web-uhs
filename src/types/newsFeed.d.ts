/*
 * Created Date: July 22nd 2025, 3:36:42 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 22nd 2025, 3:46:25 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type newsFeedDataType = {
  id: string
  app_code: string
  title: string
  content_short_description: string
  content_long_description: string
  image_url: string
  visibilty: boolean
  target_department_code: string
  target_username: string
  post_from_date: string
  post_to_date: string
  created_at: string
  created_by: string
  created_by_reference: string
  updated_date_time: string
  updated_by: string | null
}

type GetNewsFeedListDataResponseType = {
  data: newsFeedDataType[]
  message: string
  is_ok: boolean
}
