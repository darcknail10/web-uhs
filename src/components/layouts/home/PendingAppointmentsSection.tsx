/*
 * Created Date: January 16th 2025, 11:14:26 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 18th 2025, 12:00:22 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { NextRouter, useRouter } from 'next/router'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import LoadingSpinner from '@/components/ui/custom/LoadingSpinner'
import AppointmentsEmptyState from '@/components/ui/placeholder/AppointmentsEmptyState'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import fetchAppointments from '@/lib/fetchAppointments'
import useAuthStore from '@/state/useAuthStore'
import { PAGE_URL } from '@/utils/fixtures'

const PendingAppointmentsSection = () => {
  const currentUser = useAuthStore(state => state.user)
  const router: NextRouter = useRouter()
  const [data, setData] = useState<AppointmentsByCategoryType[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchData = async () => {
      const fetchData = await fetchAppointments(currentUser?.patientId || '')
      setData([...fetchData])
      setIsLoading(false)
    }

    fetchData()
  }, [])

  const handleClick = useMemo(
    () => (category: string) =>
      router.push(`${PAGE_URL.TRANSACTIONS}?category=${category}`),
    [router],
  )

  return (
    <div className="flex flex-col w-full gap-2.5 pt-8">
      <div className="flex justify-between items-center">
        <h5 className="h5-bold">Your Pending Appointments and Requests</h5>
        <Link
          href={PAGE_URL.TRANSACTIONS}
          className="font-poppins-bold text-sm text-primary">
          See All
        </Link>
      </div>
      {data.length ? (
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex space-x-4 pb-4">
            {data.map(({ category, appointments }, index) => (
              <AppointmentCard
                key={`${category}-${index}`}
                {...appointments[0]}
                category={category}
                showStatus={false}
                multpleRequestNo={appointments
                  .map(({ requestNumber }) => requestNumber)
                  .slice(0, 3)}
                onClick={() => handleClick(category)}
              />
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      ) : isLoading ? (
        <LoadingSpinner />
      ) : (
        <AppointmentsEmptyState />
      )}
    </div>
  )
}

export default PendingAppointmentsSection
