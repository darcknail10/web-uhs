/*
 * Created Date: May 30th 2025, 9:10:09 am
 * Author: Joshua Ramos (jramos@yondu.com)
 * Last Modified:
 * Modified By: Joshua Ramos (jramos@yondu.com)
 */

import toast from 'react-hot-toast'
import { getMyDiagnosticBag } from '@/services/diagnosticService'
import { useDxBagStore } from '@/state/useDxBagStore'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

export const useFetchDiagnosticMyBag = () => {
  const { setDxBagItems, setDxBagLoading } = useDxBagStore()

  const fetchDiagnosticMyBag = async (
    siteCode: string,
  ): Promise<DxBagItemType | null> => {
    if (!siteCode) {
      console.warn('No siteCode provided to fetchDiagnosticMyBag')
      return null
    }

    setDxBagLoading(true)
    try {
      const myBag = await getMyDiagnosticBag(siteCode)

      if (myBag) {
        setDxBagItems(myBag)
        return myBag
      } else {
        console.warn('No diagnostic bag data returned.')
        return null
      }
    } catch (error) {
      console.error('loadDiagnosticBag error: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
      return null
    } finally {
      setDxBagLoading(false)
    }
  }

  return { fetchDiagnosticMyBag }
}

export default useFetchDiagnosticMyBag
