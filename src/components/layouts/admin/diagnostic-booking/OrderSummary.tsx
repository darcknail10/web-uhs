/*
 * Created Date: April 29th 2025, 10:44:18 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: May 9th 2025, 9:24:54 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { recomputeDxBookingOrderSummary } from '@/services/diagnosticService'
import { useAdminDxBookingStore } from '@/state/useAdminDxBookingStore'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

import DiagnosticsBookingSummarySection from './OrderSummarySection'

const DiagnosticsBookingOrderSummary: React.FC = (): ReactNode => {
  const walkInRequests: AdminDxWalkInBookingServiceType =
    useAdminDxBookingStore(state => state.walkInBooking)
  const withAppointmentRequests: AdminDxWithApptBookingServiceType =
    useAdminDxBookingStore(state => state.withAppointmentBooking)
  const [computedRequests, setComputedRequests] =
    useState<AdminDxRecomputedSummaryDataType>()
  const [isComputing, setIsComputing] = useState<boolean>(false)

  useEffect(() => {
    const recomputeOrderSummary = async () => {
      setIsComputing(true)

      const payload: AdminDxBookingRecomputeSummaryRequestType = {
        services: [
          ...walkInRequests.dxServices.map(service => ({
            serviceId: service.serviceCode,
            siteId: Number(walkInRequests.siteCode),
          })),
          ...withAppointmentRequests.dxServices.map(service => ({
            serviceId: service.serviceCode,
            siteId: Number(withAppointmentRequests.siteCode),
          })),
        ],
      }

      try {
        const { isSuccess, data, errorMessage } =
          await recomputeDxBookingOrderSummary(payload)
        if (isSuccess) {
          setComputedRequests(data)
        } else {
          toast.error(errorMessage, {
            position: 'bottom-left',
          })
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        toast.error(`${GENERIC_ERROR_MESSAGE} during recomputation`)
        console.error(
          'Recompute Admin Diagnostic Booking Order Summary error: ',
          error?.message ?? GENERIC_ERROR_MESSAGE,
        )
      } finally {
        setIsComputing(false)
      }
    }

    if (
      walkInRequests.dxServices.length > 0 ||
      withAppointmentRequests.dxServices.length > 0
    ) {
      recomputeOrderSummary()
    }
  }, [walkInRequests, withAppointmentRequests])

  return (
    <div className="flex flex-col gap-2 mt-4">
      <p className="body-bold text-[16px]">Order Summary</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-52">
        <DiagnosticsBookingSummarySection
          title="Walk-in"
          data={computedRequests?.walkinRequests || []}
          loading={isComputing}
        />
      </div>

      <hr className="border-stroke" />

      <div className="flex flex-row justify-between items-start">
        <div className="flex flex-row items-center gap-1">
          <p className="body-bold text-textPrimary">Total amount</p>
          <p className="caption-regular text-gray-500">&#40;incl. VAT&#41;</p>
        </div>
        <p className="h6-bold text-textPrimary">
          {formatAmount(computedRequests?.totalAmount ?? 0)}
        </p>
      </div>
    </div>
  )
}

export default DiagnosticsBookingOrderSummary
