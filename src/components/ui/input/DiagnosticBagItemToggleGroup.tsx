/*
 * Created Date: February 4th 2025, 7:30:54 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { Controller, useForm } from 'react-hook-form'
import DateTimeSlotPickerLayout from '@/components/layouts/forms/DateTimeSlotPickerLayout'
import {
  getDiagnosticAvailableDates,
  getDiagnosticAvailableTimeSlots,
} from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { BRANCH_LIST_CODES } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

import { Checkbox } from '../checkbox'

type BagItemToggleGroupMultipleProps = {
  value: DxOrderType[]
  onSelectChange?: (_value: DxOrderType[]) => void
  onDateTimeChange?: (
    _productCode: string,
    _date: string,
    _timeSlot: string,
  ) => void
}

const DiagnosticBagItemToggleGroup: FC<BagItemToggleGroupMultipleProps> = ({
  value = [],
  onSelectChange,
  onDateTimeChange,
}) => {
  const { control } = useForm()
  const router: NextRouter = useRouter()
  const { dynamicSearchParams } = useDiagnosticStore()

  const handleSelectCartItem = (
    itemCode: string | null,
    isChecked: boolean,
  ) => {
    const updatedItems = value.map(item =>
      item.productCode === itemCode ? { ...item, isSelected: isChecked } : item,
    )
    onSelectChange?.(updatedItems)
  }

  const [disabledDateProps, setDisabledDateProps] =
    useState<DiagnosticAvailableDatesRequestType>()
  const filterOrderByDepartment: GroupedByDepartment = value.reduce(
    (acc, item) => {
      const dept: DxOrderDepartmentType = item.departmentSite.department
      const deptId: number = dept?.departmentId
      const deptName: string = dept?.description

      if (!acc[deptId]) {
        acc[deptId] = {
          departmentName: deptName,
          orders: [],
        }
      }

      acc[deptId].orders.push(item)
      return acc
    },
    {} as GroupedByDepartment,
  )
  const handleOnSelectDateTimeSlotPicker = (
    productCode: string,
    date?: string,
    time?: string,
  ) => {
    if (date && time) {
      onDateTimeChange?.(productCode, date, time)
    }
  }

  const handleSelectAll = (isChecked: boolean) => {
    const updatedItems = value.map(item => ({
      ...item,
      isSelected: isChecked,
    }))
    onSelectChange?.(updatedItems)
  }

  const isAllSelected: boolean = value.every(item => item.isSelected === true)

  useEffect(() => {
    if (!router.isReady) return

    const currentDate: Date = new Date()
    const month: number = currentDate.getMonth() + 1 //Adding +1 because getMonth is a zero-based index
    const year: number = currentDate.getFullYear()

    setDisabledDateProps({
      month,
      year,
      site: BRANCH_LIST_CODES[dynamicSearchParams.siteId as number],
    })
  }, [router.isReady])

  const onFetchDates = async (params: unknown) => {
    const result: GetGenericResponseType = await getDiagnosticAvailableDates(
      params as DiagnosticAvailableDatesRequestType,
    )
    return result
  }
  const onFetchTimeSlots = async (productCode: string, date: string) => {
    return await getDiagnosticAvailableTimeSlots({
      date,
      site: disabledDateProps?.site as string,
      productCode,
    })
  }
  return (
    <div className="space-y-5 mt-5">
      <div className="flex gap-3">
        <Checkbox
          id="Select All"
          className="border border-stroke w-5 h-5"
          checked={isAllSelected}
          onCheckedChange={isChecked => handleSelectAll(isChecked as boolean)}
        />
        <p className="h6 font-semibold text-textPrimary">Select All</p>
      </div>
      {Object.entries(filterOrderByDepartment)
        .sort(([, a], [, b]) =>
          a.departmentName.localeCompare(b.departmentName),
        )
        .map(([deptId, groupOrders]) => (
          <div key={deptId} className="flex flex-col gap-4">
            <h6 className="font-extrabold">{groupOrders.departmentName}</h6>
            {groupOrders.orders
              .sort((a, b) => a.description.localeCompare(b.description))
              .map((item, index) => (
                <div className="flex flex-col gap-3" key={item.productCode}>
                  <Controller
                    key={`${item.productCode}-${index}`}
                    control={control}
                    name={item.productCode}
                    render={() => (
                      <div className="flex flex-row items-center gap-3 h-auto w-full">
                        <Checkbox
                          id={item.productCode ?? ''}
                          className="border border-stroke w-5 h-5"
                          checked={item.isSelected}
                          onCheckedChange={isChecked =>
                            handleSelectCartItem(
                              item.productCode,
                              isChecked as boolean,
                            )
                          }
                        />
                        <p className="h6 font-semibold text-textPrimary">
                          {item.description}
                        </p>
                        <p className="h6-regular ml-auto">
                          {formatAmount(item.price)}
                        </p>
                      </div>
                    )}
                  />
                  {item.appointmentDate && (
                    <DateTimeSlotPickerLayout
                      label="Check-Up Date"
                      dateValue={item.appointmentDate}
                      timeValue={item.appointmentTimeSlot}
                      onSelectedChange={(date, time) => {
                        handleOnSelectDateTimeSlotPicker(
                          item.productCode,
                          date,
                          time.label,
                        )
                      }}
                      dateParams={{
                        ...disabledDateProps,
                        productCode: item.productCode,
                      }}
                      onFetchDates={onFetchDates}
                      onFetchTimeSlots={date =>
                        onFetchTimeSlots(item.productCode, date)
                      }
                    />
                  )}
                </div>
              ))}
          </div>
        ))}
    </div>
  )
}

export default DiagnosticBagItemToggleGroup
