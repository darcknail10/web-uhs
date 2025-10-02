/*
 * Created Date: January 17th 2025, 9:57:37 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 19th 2025, 9:45:17 am
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, {
  FC,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Controller, useForm } from 'react-hook-form'
import ContentContainer from '@/components/layouts/ContentContainer'
import DateTimeSlotPickerLayout from '@/components/layouts/forms/DateTimeSlotPickerLayout'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormTextArea from '@/components/ui/input/FormTextArea'
import { Label } from '@/components/ui/label'
import {
  addProcedure,
  getDiagnosticAvailableDates,
  getDiagnosticAvailableTimeSlots,
  getNormalizedDiagnosticTimeSlots,
} from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import { useUnderSelfServiceStore } from '@/state/useUnderSelfServiceStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  BRANCH_LIST_CODES,
  DATE_TIMESLOT_PICKER_VARIANT_TYPE,
  DATETIME_FORMAT,
  PAGE_URL,
  siteMappingIndex,
} from '@/utils/fixtures'
import { DEFAULT_WALKIN_DOCTORS_SELECTION } from '@/utils/mapper'

//TODO: Add date and timeslot picker for walk in services
const BookServicePage: FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { serviceId, siteId } = router.query
  const { dynamicSearchParams, selectedService } = useDiagnosticStore()
  const { setDxBagItems } = useDxBagStore()
  const defaultValues = useMemo(
    () => ({
      diagnosisField: '',
      prescriptionFile: null,
      checkupDate: null,
    }),
    [],
  )
  const [checkupDate, setCheckupDate] = useState<string | undefined>(undefined)
  const [checkupTime, setCheckupTime] = useState<Option>()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [dateParams, setDateParams] =
    useState<DiagnosticAvailableDatesRequestType>()

  const { control } = useForm({
    defaultValues,
  })

  const serviceDetails = useMemo(
    () => ({
      site: siteMappingIndex[
        dynamicSearchParams.siteId as keyof typeof siteMappingIndex
      ],
      doctorName: dynamicSearchParams.requestingDoctorName,
    }),
    [dynamicSearchParams],
  )

  const { inputValueImpression, setInputValueImpression } =
    useUnderSelfServiceStore()

  useEffect(() => {
    if (!router.isReady) return

    const currentDate: Date = new Date()
    const month: number = currentDate.getMonth() + 1 //Adding +1 because getMonth is a zero-based index
    const year: number = currentDate.getFullYear()

    setDateParams({
      month,
      year,
      site: BRANCH_LIST_CODES[dynamicSearchParams.siteId as number],
      productCode: serviceId as string,
    })
  }, [router.isReady])

  const handleNextButton = useCallback(async () => {
    setIsLoading(true)
    const doctorCode =
      dynamicSearchParams.requestingDoctorId ===
      DEFAULT_WALKIN_DOCTORS_SELECTION.value
        ? ''
        : dynamicSearchParams.requestingDoctorId
    const { success, data } = await addProcedure({
      serviceId: serviceId as string,
      site: siteId as string,
      payload: {
        appointmentDate: formatDateTime(
          new Date(checkupDate ?? ''),
          DATETIME_FORMAT.YEAR_MONTH_DATE,
        ),
        timeSlot: checkupTime?.label,
        note: inputValueImpression,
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
    setIsLoading(false)
    if (success) {
      router.push(PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_BAG)
      setDxBagItems(data as DxBagItemType)
    }
  }, [dynamicSearchParams, serviceId, siteId, checkupDate, checkupTime])

  const disableNextButton = useCallback(() => {
    if (isLoading) return true
    return !(checkupDate && checkupTime)
  }, [isLoading, checkupDate, checkupTime])

  const handleOnSelectDateTimeSlotPicker = (
    date?: string,
    timeSlot?: Option,
  ) => {
    setCheckupDate(date)
    setCheckupTime(timeSlot)
  }

  const onFetchDates = async (params: unknown) => {
    if (selectedService.isAppointment) {
      const result: GetGenericResponseType = await getDiagnosticAvailableDates(
        params as DiagnosticAvailableDatesRequestType,
      )
      return result
    } else {
      return {
        data: [],
        success: true,
      }
    }
  }
  const onFetchTimeSlots = async (date: string) => {
    if (selectedService.isAppointment) {
      return await getDiagnosticAvailableTimeSlots({
        date,
        site: BRANCH_LIST_CODES[dynamicSearchParams.siteId as number],
        productCode: serviceId as string,
      })
    } else {
      return await getNormalizedDiagnosticTimeSlots()
    }
  }
  return (
    <>
      <ContentContainer
        title="Request Details"
        hasTitleButton={false}
        className="content-container"
        contentClassName="px-6 pt-4 pb-9">
        <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
          <div className="w-full p-5 bg-white rounded-lg flex-col justify-start items-start gap-12 inline-flex">
            <div>
              <Label className="h6-bold whitespace-nowrap  text-textPrimary mb-1">
                Site
              </Label>
              <div className="h6-regular text-textPrimary">
                {serviceDetails.site}
              </div>
            </div>
            <div className="w-full flex-col">
              <Label className="h6-bold whitespace-nowrap  text-textPrimary mb-1">
                Requesting Doctors
              </Label>
              <div className="h6-regular mb- text-textPrimary mb-4">
                {serviceDetails.doctorName}
              </div>
              <Controller
                control={control}
                name="diagnosisField"
                render={({ field: { onChange } }) => {
                  const handleTrimChange = (getValue: string) => {
                    onChange(getValue)
                    setInputValueImpression(getValue)
                  }
                  return (
                    <FormTextArea
                      id="diagnosisField"
                      placeholder="Impression/Diagnosis field"
                      value={inputValueImpression}
                      maxLength={450}
                      onChange={handleTrimChange}
                      showCounter
                      isFloatingLabel={false}
                    />
                  )
                }}
              />
            </div>
            <div className="w-full flex-col">
              <Label className="h6-bold whitespace-nowrap text-textPrimary">
                Choose Appointment Schedule
                <span className="text-red-500 pl-0.5">*</span>
              </Label>
              <div className="my-4">
                <DateTimeSlotPickerLayout
                  label="Check-Up Date"
                  dateValue={checkupDate}
                  timeValue={checkupTime?.label}
                  onSelectedChange={handleOnSelectDateTimeSlotPicker}
                  dateParams={dateParams}
                  variant={DATE_TIMESLOT_PICKER_VARIANT_TYPE.SECONDARY}
                  onFetchDates={onFetchDates}
                  onFetchTimeSlots={date => onFetchTimeSlots(date)}
                />
              </div>
            </div>
            <SubmitButton
              onClick={handleNextButton}
              disabled={disableNextButton()}
              loading={isLoading}
              className="h-12 pt-4">
              Next
            </SubmitButton>
          </div>
        </div>
      </ContentContainer>
    </>
  )
}

export default BookServicePage
