/*
 * Created Date: June 18th 2025, 12:32:22 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 5:08:42 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import InPatientStatCard from '@/components/layouts/doctor-portal/InPatientStatCard'
import TrendChart from '@/components/layouts/doctor-portal/TrendChart'
import WelcomeUserBanner from '@/components/layouts/home/WelcomeUserBanner'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import { PATIENT_STATUS_VALUE } from '@/fixtures/doki'
import { formatTrendChartData } from '@/lib/utils'
import { getDashboardInfo } from '@/services/dokiService'

const DoctorPortalPage: React.FC = (): ReactNode => {
  const [dashboardInfo, setDashboardInfo] =
    useState<DokiDashboardInfoType | null>()
  const [isFetchingInfo, setIsFetchingInfo] = useState<boolean>(false)
  const router: NextRouter = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      setIsFetchingInfo(true)
      try {
        const data: GetdokiDashboardInfoResponseType = await getDashboardInfo()
        setDashboardInfo(data.data ?? null)
      } catch (error) {
        console.error('Failed to fetch dashboard info:', error)
      } finally {
        setIsFetchingInfo(false)
      }
    }

    fetchData()
  }, [])

  const handleInPatientCard = () => {
    router.push(DOCTOR_PORTAL_URL.INPATIENT)
  }

  const handleErPatientCard = () => {
    router.push(DOCTOR_PORTAL_URL.ERPATIENT)
  }

  const handleForDischargeCard = () => {
    router.push(
      `${DOCTOR_PORTAL_URL.INPATIENT}?status=${PATIENT_STATUS_VALUE.FOR_DISCHARGE}`,
    )
  }

  return (
    <>
      <WelcomeUserBanner customGreeting="Welcome" />
      <div className="flex flex-col gap-3 mt-8">
        <h4>Patient Dashboard</h4>
        <div className="grid grid-cols-3 gap-4">
          <InPatientStatCard
            onClick={handleInPatientCard}
            label="In-Patient"
            count={dashboardInfo?.current_in_patients.total ?? '-'}
            isLoading={isFetchingInfo}
          />
          <InPatientStatCard
            onClick={handleErPatientCard}
            label="ER Patient"
            count={dashboardInfo?.current_er_patients.total ?? '-'}
            isLoading={isFetchingInfo}
          />
          <InPatientStatCard
            onClick={handleForDischargeCard}
            label="For Discharge"
            count={dashboardInfo?.current_in_patients.for_discharge ?? '-'}
            isLoading={isFetchingInfo}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <TrendChart
            chartLabel="30-Day Trend"
            showYAxisLabel
            trendData={formatTrendChartData(dashboardInfo?.past30_days ?? [])}
            legend="Patients"
            dateFormatOptions={{ day: 'numeric' }}
            isLoading={isFetchingInfo}
          />
          <TrendChart
            chartLabel="12-Month Trend"
            trendData={formatTrendChartData(dashboardInfo?.past12_months ?? [])}
            legend="Patients"
            dateFormatOptions={{ month: 'short' }}
            isLoading={isFetchingInfo}
          />
        </div>
      </div>
    </>
  )
}

export default DoctorPortalPage
