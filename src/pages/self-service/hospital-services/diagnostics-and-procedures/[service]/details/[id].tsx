/*
 * Created Date: January 18th 2025, 8:20:41 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 24th 2025, 5:15:02 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useCallback, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import DiagnosticServiceDetails from '@/components/layouts/diagnostics-and-services/DiagnosticServiceDetails'
import GenericModal from '@/components/ui/modal/GenericModal'
import useFetchDiagnosticMyBag from '@/lib/fetchDiagnosticMyBag'
import {
  addProcedure,
  getDiagnosticProceduresDetails,
} from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import {
  MAX_SERVICE_COUNT,
  MAX_SERVICE_COUNT_DISPLAY_PROMPT,
  PAGE_URL,
  YES,
} from '@/utils/fixtures'
import { DEFAULT_WALKIN_DOCTORS_SELECTION } from '@/utils/mapper'

const DiagnosticServiceDetailsPage = () => {
  const router: NextRouter = useRouter()
  const { siteId, id } = router.query
  const [details, setDetails] = useState<DiagnosticServiceDataItem | null>(null)
  const { walkInOrders, appointmentOrders, appointmentDate } = useDxBagStore()
  const { dynamicSearchParams, selectedService } = useDiagnosticStore()
  const [isBagFull, setIsBagFull] = useState<boolean>(false)
  const myBagCount = [...walkInOrders, ...appointmentOrders].length || 0
  const { fetchDiagnosticMyBag } = useFetchDiagnosticMyBag()
  const redirectToRequestDetails = useCallback(() => {
    router.push(
      {
        pathname: PAGE_URL.BOOK_SERVICE,
        query: { serviceId: details?.serviceId, siteId: details?.hisSiteCode },
      },
      undefined,
      { shallow: true },
    )
  }, [details])

  useEffect(() => {
    const fetchServiceDetails = async () => {
      const response = await getDiagnosticProceduresDetails(
        id as string,
        siteId as string,
      )

      setDetails(response.data)
    }

    if (router.isReady) {
      fetchServiceDetails()
    }
  }, [router])

  const onSaveBooking = () => {
    /* Check if WalkIn Orders has an item that requires a prescription */
    const withPrescriptionOrder: boolean = walkInOrders.some(
      order => order.isPrescriptionRequired,
    )
    const isAppointment: boolean = details?.isAppointment ?? false
    const isPrescriptionRequired: boolean = details?.isPrescription === YES

    if (isAppointment) {
      redirectToRequestDetails()
    } else {
      if (
        !walkInOrders.length ||
        (isPrescriptionRequired && !withPrescriptionOrder)
      ) {
        redirectToRequestDetails()
      } else {
        saveProcedureToBag()
      }
    }
  }
  const onBooking = useCallback(() => {
    if (myBagCount === MAX_SERVICE_COUNT_DISPLAY_PROMPT) {
      setIsBagFull(true)
      return
    }

    onSaveBooking()
  }, [myBagCount, details?.serviceId, router])

  const saveProcedureToBag = useCallback(async () => {
    const doctorCode =
      dynamicSearchParams.requestingDoctorId ===
      DEFAULT_WALKIN_DOCTORS_SELECTION.value
        ? ''
        : dynamicSearchParams.requestingDoctorId
    const { success } = await addProcedure({
      serviceId: id as string,
      site: siteId as string,
      payload: {
        appointmentDate: appointmentDate,
        ...(selectedService.isAppointment
          ? {
              requestingDrCode: doctorCode,
              requestingDrName: dynamicSearchParams.requestingDoctorName,
            }
          : {
              walkInDrCode: doctorCode,
              walkInDrName: dynamicSearchParams.requestingDoctorName,
            }),
      },
    })

    if (success) {
      router.push(PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_BAG)
      await fetchDiagnosticMyBag(siteId as string)
    }
  }, [dynamicSearchParams, id, siteId])

  const onGenericModalConfirm = () => {
    setIsBagFull(false)
    onSaveBooking()
  }
  return (
    <ContentContainer
      title={`${dynamicSearchParams.departmentName || 'Diagnostics and procedures'}`}
      hasTitleButton={false}
      className="max-w-[560px]"
      contentClassName="p-4 gap-4">
      <DiagnosticServiceDetails
        disabled={myBagCount >= MAX_SERVICE_COUNT}
        onClick={onBooking}
        {...details}
      />
      <GenericModal
        open={isBagFull}
        confirmText="Okay"
        content="You have reached the maximum of 20 exams per request, please delete procedures added to your bag if you wish to add more procedures"
        onOpenChange={() => {
          setIsBagFull(false)
        }}
        confirm={onGenericModalConfirm}
      />
    </ContentContainer>
  )
}

export default DiagnosticServiceDetailsPage
