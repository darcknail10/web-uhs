/*
 * Created Date: January 17th 2025, 2:48:12 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 7th 2025, 2:12:33 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import AppointmentsContainer from '@/components/layouts/appointments/AppointmentsContainer'
import AppointmentTabSelection from '@/components/layouts/appointments/AppointmentTabSelection'
import ContentContainer from '@/components/layouts/ContentContainer'
import AppointmentsPageEmptyState from '@/components/ui/placeholder/AppointmentsPageEmptyState'
import { formatServiceRequestData } from '@/lib/utils'
import { getServiceRequests } from '@/services/serviceRequestService'
import useAuthStore from '@/state/useAuthStore'
import { ACTIVE, APPOINTMENT_TAB, INACTIVE, SiteTypeId } from '@/utils/fixtures'

const AppointmentsPage = () => {
  const router: NextRouter = useRouter()
  const { status } = router.query
  const recordStatus = status ? Number(status) : ACTIVE

  const queryCategory = router.query.category || APPOINTMENT_TAB.HOSPITAL
  const [category, setCategory] = useState<string>(queryCategory as string)
  const [appointments, setAppointments] = useState<AppointmentType[]>([])
  const [siteTypeId, setSiteTypeId] = useState<number>(SiteTypeId.HOSPITAL)
  const currentUser = useAuthStore(state => state.user)

  // check if there's a "category" query parameter on 1st load
  useEffect(() => {
    if (router.isReady) {
      if (queryCategory === APPOINTMENT_TAB.MEDICAL_MALL) {
        setSiteTypeId(SiteTypeId.MEDICAL_MALL)
        setCategory(APPOINTMENT_TAB.MEDICAL_MALL)
      } else {
        setSiteTypeId(SiteTypeId.HOSPITAL)
        setCategory(APPOINTMENT_TAB.HOSPITAL)
      }
    }
  }, [router.isReady])

  useEffect(() => {
    const fetchData = async (patientId: string) => {
      const fetchData: GetServiceRequestsResponseType[] =
        await getServiceRequests({
          patientId,
          siteTypeId,
          recordStatus,
        })
      setAppointments([...formatServiceRequestData(fetchData)])
    }

    if (currentUser?.patientId) {
      fetchData(currentUser?.patientId)
    }
  }, [currentUser?.patientId, siteTypeId, recordStatus, router.isReady])

  const handleTabSelection = (tab: string) => {
    setCategory(tab)

    if (tab === APPOINTMENT_TAB.HOSPITAL) {
      setSiteTypeId(1)
    } else if (tab === APPOINTMENT_TAB.MEDICAL_MALL) {
      setSiteTypeId(2)
    }
  }

  const handleHistoryButtonClick = () => {
    router.push({
      pathname: router.pathname,
      query: { ...router.query, status: INACTIVE },
    })
  }

  const handleBackButtonClick = () => {
    if (recordStatus === INACTIVE) {
      router.push({
        pathname: router.pathname,
        query: { ...router.query, status: ACTIVE },
      })
    } else {
      router.back()
    }
  }
  return (
    <ContentContainer
      title={
        recordStatus
          ? 'Your Pending Appointments and Requests'
          : 'Your Appointments and Requests History'
      }
      onBack={handleBackButtonClick}
      onTitleButtonClick={handleHistoryButtonClick}
      hasTitleButton={true}>
      <AppointmentTabSelection
        selectedTab={category}
        onSelectTab={handleTabSelection}
      />
      {appointments.length ? (
        <AppointmentsContainer appointments={appointments} />
      ) : (
        <AppointmentsPageEmptyState />
      )}
    </ContentContainer>
  )
}

export default AppointmentsPage
