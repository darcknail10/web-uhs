/*
 * Created Date: June 16th 2025, 9:20:09 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 16th 2025, 9:26:57 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */
import React, { useEffect, useState } from 'react'
import clsx from 'clsx'
import { Pencil, Save, Trash2 } from 'lucide-react'
import {
  getDiagnosticAvailableDates,
  getDiagnosticAvailableTimeSlots,
  getNormalizedDiagnosticTimeSlots,
} from '@/services/diagnosticService'
import { currentFullDate, formatDateTime } from '@/utils/datetimeHelper'
import {
  DATE_TIMESLOT_PICKER_VARIANT_TYPE,
  DATETIME_FORMAT,
  PROCEDURE_TYPE,
  siteOptions,
} from '@/utils/fixtures'

import DateTimeSlotPickerLayout from '../../forms/DateTimeSlotPickerLayout'

interface IDiagnosticOrdersList {
  booking: AdminDxWalkInBookingServiceType | AdminDxWithApptBookingServiceType
  title: string
  onSaveEdit: (
    date: string,
    timeSlot: string,
    service: WalkInDxBookedServiceType | WithApptDxBookedServiceType,
  ) => void
  deleteAction: (id: string, type: string) => void
  onEdit?: (isEdit: boolean) => void
}

const DiagnosticOrdersList = ({
  booking,
  title,
  deleteAction,
  onSaveEdit,
  onEdit,
}: IDiagnosticOrdersList) => {
  const doctor: string = booking.requestingDoctorName
  const site: string = booking.site
  const [withApptDate, setWithApptDate] = useState<Record<string, string>>({})
  const [withApptTimeSlot, setWithApptTimeSlot] = useState<
    Record<string, string>
  >({})
  const [walkInApptDate, setWalkInApptDate] = useState<string>('')
  const [walkInApptTimeSlot, setWalkInApptTimeSlot] = useState<string>('')
  const [editingStates, setEditingStates] = useState<Record<string, boolean>>(
    {},
  )
  const currentDate = currentFullDate()

  useEffect(() => {
    const initialEditingStates: Record<string, boolean> = {}

    if (booking.type === PROCEDURE_TYPE.WALKIN) {
      let editableServiceCode: string | null = null

      // Find the LAST service with no appointment date
      booking.dxServices.forEach(svc => {
        const appointmentDate = (booking as AdminDxWalkInBookingServiceType)
          .appointmentDate

        // keep updating to get the last one
        if (!appointmentDate) {
          editableServiceCode = svc.serviceCode
        }
      })

      // Set editing true only for the last found, false for others
      booking.dxServices.forEach(svc => {
        initialEditingStates[svc.serviceCode] =
          svc.serviceCode === editableServiceCode
      })
    } else {
      booking.dxServices.forEach(svc => {
        const appointmentDate = (svc as WithApptDxBookedServiceType)
          .appointmentDate
        initialEditingStates[svc.serviceCode] = !appointmentDate
      })
    }

    setEditingStates(initialEditingStates)
  }, [booking])

  // Normalize data
  const normalizedServices = booking.dxServices.map(svc => ({
    index: svc.index,
    department: svc.department,
    departmentId: svc.departmentId,
    service: svc.service,
    serviceCode: svc.serviceCode,
    appointmentDate:
      booking.type === PROCEDURE_TYPE.WALKIN
        ? (booking as AdminDxWalkInBookingServiceType).appointmentDate
        : (svc as WithApptDxBookedServiceType).appointmentDate,
    timeSlot:
      booking.type === PROCEDURE_TYPE.WALKIN
        ? (booking as AdminDxWalkInBookingServiceType).timeSlot
        : (svc as WithApptDxBookedServiceType).timeSlot,
    isPrescription: svc.isPrescription,
  }))

  // Group by department
  const grouped = normalizedServices.reduce<
    Record<string, typeof normalizedServices>
  >((acc, svc) => {
    if (!acc[svc.department]) acc[svc.department] = []
    acc[svc.department].push(svc)
    return acc
  }, {})

  // Check if any service is in editing mode
  // For Walk-in only
  const isAnyEditing = Object.values(editingStates).includes(true)

  // Toggle the editing state for a specific service
  const handleEditToggle = (serviceCode: string) => {
    // If the booking type is WALKIN, only one service should be in editing mode
    if (booking.type === PROCEDURE_TYPE.WALKIN) {
      onEdit?.(true)
      setEditingStates(prev => {
        // If the service is already in editing mode, disable it
        if (prev[serviceCode]) {
          return { ...prev, [serviceCode]: false }
        }

        // Reset all services to false and then set the selected service to true
        const newEditingStates = Object.keys(prev).reduce(
          (acc, key) => {
            acc[key] = false // Set all to false
            return acc
          },
          {} as Record<string, boolean>,
        )

        newEditingStates[serviceCode] = true // Enable editing for the selected service
        return newEditingStates
      })
    } else {
      // Allow multiple editing states for With-appointment
      // Toggle editing mode for the clicked service
      setEditingStates(prev => ({
        ...prev,
        [serviceCode]: !prev[serviceCode],
      }))
      setWithApptDate(prev => ({
        ...prev,
        [serviceCode]: withApptDate[serviceCode],
      }))
      setWithApptTimeSlot(prev => ({
        ...prev,
        [serviceCode]: withApptTimeSlot[serviceCode],
      }))
    }
  }

  const handleSaveEdit = <T extends GenericBookingServiceType>(
    service: T,
    type: string,
  ) => {
    if (type === PROCEDURE_TYPE.WALKIN) {
      if (walkInApptDate) {
        onEdit?.(false)
        onSaveEdit(walkInApptDate, walkInApptTimeSlot, service)
        setWalkInApptDate('')
        setWalkInApptTimeSlot('')
      }
    } else {
      if (withApptDate) {
        onSaveEdit(
          withApptDate[service.serviceCode],
          withApptTimeSlot[service.serviceCode],
          service,
        )
      }
    }

    // Only reset editing state for the saved service
    setEditingStates(prev => ({
      ...prev,
      [service.serviceCode]: false,
    }))
  }

  const handleOnSelectDateTimeSlotPicker = (
    type: string,
    date: string,
    timeSlot: Option,
    serviceCode?: string,
  ) => {
    if (type === PROCEDURE_TYPE.WALKIN) {
      setWalkInApptDate(date ?? '')
      setWalkInApptTimeSlot(timeSlot?.label ?? '')
    } else {
      setWithApptDate(prev => ({
        ...prev,
        [String(serviceCode)]: date ?? '',
      }))
      setWithApptTimeSlot(prev => ({
        ...prev,
        [String(serviceCode)]: timeSlot?.label ?? '',
      }))
    }
  }

  const onFetchDates = async (params: DiagnosticAvailableDatesRequestType) => {
    if (booking.type === PROCEDURE_TYPE.APPOINTMENT) {
      const result: GetGenericResponseType =
        await getDiagnosticAvailableDates(params)
      return result
    } else {
      return {
        data: [],
        success: true,
      }
    }
  }
  const onFetchTimeSlots = async (
    date: string,
    site: string,
    productCode: string,
  ) => {
    const siteCode: string =
      siteOptions.find(item => item.label === site)?.value ?? ''

    if (booking.type === PROCEDURE_TYPE.APPOINTMENT) {
      return await getDiagnosticAvailableTimeSlots({
        date,
        site: siteCode,
        productCode,
      })
    } else {
      return await getNormalizedDiagnosticTimeSlots()
    }
  }

  return (
    <div className="space-y-2 mt-4">
      <h5 className="font-bold text-textPrimary">{title}</h5>
      {booking.dxServices.length > 0 ? (
        <div className="flex flex-col gap-2">
          <div className="flex gap-3">
            <div className="w-[200px] cxi-details-label">Requesting Doctor</div>
            <div className="w-[100px] cxi-details-label">Site</div>
            <div className="w-[160px] cxi-details-label">Appointment Date</div>
            <div className="w-[100px] cxi-details-label">Department</div>
            <div className="flex-1 cxi-details-label">
              Diagnostics and Procedures
            </div>
          </div>
          {Object.entries(grouped).map(([dept, services], deptIndex) =>
            services.map((svc, svcIndex) => {
              const showDoctor = deptIndex === 0 && svcIndex === 0
              const showSite = deptIndex === 0 && svcIndex === 0
              const showDept = svcIndex === 0
              const showDate =
                booking.type === PROCEDURE_TYPE.WALKIN
                  ? deptIndex === 0 && svcIndex === 0
                  : true

              return (
                <React.Fragment key={`${dept}-${svcIndex}`}>
                  <div className="flex  gap-3">
                    <div className="w-[200px] text-sm">
                      {showDoctor ? doctor : ''}
                    </div>
                    <div className="w-[100px] text-sm">
                      {showSite ? site : ''}
                    </div>
                    <div className="w-[160px] text-sm">
                      {showDate ? (
                        booking.type === PROCEDURE_TYPE.WALKIN ? (
                          deptIndex === 0 && svcIndex === 0 && isAnyEditing ? (
                            <DateTimeSlotPickerLayout
                              label="Choose date"
                              dateValue={walkInApptDate || svc.appointmentDate}
                              timeValue={walkInApptTimeSlot}
                              onSelectedChange={(date, timeslot) =>
                                handleOnSelectDateTimeSlotPicker(
                                  PROCEDURE_TYPE.WALKIN,
                                  date,
                                  timeslot,
                                )
                              }
                              variant={
                                DATE_TIMESLOT_PICKER_VARIANT_TYPE.TERTIARY
                              }
                              onFetchDates={onFetchDates}
                              onFetchTimeSlots={date =>
                                onFetchTimeSlots(date, site, svc.serviceCode)
                              }
                            />
                          ) : (
                            <div>
                              {svc.appointmentDate && (
                                <p className="text-xs">
                                  {formatDateTime(
                                    new Date(svc.appointmentDate),
                                    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                                  )}
                                </p>
                              )}
                              {svc.timeSlot && (
                                <p className="text-xs">{`(${svc.timeSlot})`}</p>
                              )}
                            </div>
                          )
                        ) : editingStates[svc.serviceCode] ? (
                          <DateTimeSlotPickerLayout
                            label="Choose date"
                            dateValue={
                              withApptDate[svc.serviceCode] ||
                              svc.appointmentDate
                            }
                            timeValue={withApptTimeSlot[svc.serviceCode]}
                            onSelectedChange={(date, timeslot) =>
                              handleOnSelectDateTimeSlotPicker(
                                PROCEDURE_TYPE.APPOINTMENT,
                                date,
                                timeslot,
                                svc.serviceCode,
                              )
                            }
                            variant={DATE_TIMESLOT_PICKER_VARIANT_TYPE.TERTIARY}
                            dateParams={{
                              month: currentDate.month,
                              year: currentDate.year,
                              site: booking.siteCode,
                              productCode: svc.serviceCode,
                            }}
                            onFetchDates={onFetchDates}
                            onFetchTimeSlots={date =>
                              onFetchTimeSlots(date, site, svc.serviceCode)
                            }
                          />
                        ) : (
                          <div>
                            {svc.appointmentDate && (
                              <p className="text-xs">
                                {formatDateTime(
                                  new Date(svc.appointmentDate),
                                  DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                                )}
                              </p>
                            )}
                            {svc.timeSlot && (
                              <p className="text-xs">{`(${svc.timeSlot})`}</p>
                            )}
                          </div>
                        )
                      ) : (
                        ''
                      )}
                    </div>
                    <div className="w-[100px] text-sm">
                      {showDept ? dept : ''}
                    </div>
                    <div className="flex justify-between flex-1">
                      <p className="text-sm">{svc.service}</p>
                      <div className="flex gap-3 ml-2 item-center">
                        {editingStates[svc.serviceCode] && (
                          <Save
                            className={clsx(
                              'cursor-pointer',
                              booking.type === PROCEDURE_TYPE.WALKIN &&
                                walkInApptTimeSlot === ''
                                ? 'text-gray-400 pointer-events-none'
                                : 'text-primary',
                            )}
                            onClick={() =>
                              handleSaveEdit(
                                svc as GenericBookingServiceType,
                                booking.type,
                              )
                            }
                            size={18}
                          />
                        )}
                        <Pencil
                          size={16}
                          className={`cursor-pointer ${editingStates[svc.serviceCode] ? 'text-gray-400 pointer-events-none' : 'text-primary'}`}
                          onClick={() => handleEditToggle(svc.serviceCode)}
                        />
                        <Trash2
                          size={16}
                          className={`cursor-pointer ${editingStates[svc.serviceCode] ? 'text-gray-400 pointer-events-none' : 'text-error'}`}
                          onClick={() =>
                            deleteAction(svc.serviceCode, booking.type)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              )
            }),
          )}
        </div>
      ) : (
        <p className="text-center text-textTertiary font-bold">No Data</p>
      )}
    </div>
  )
}

export default DiagnosticOrdersList
