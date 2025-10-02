/*
 * Created Date: February 10th 2025, 11:20:01 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { isEmpty, isUndefined } from 'lodash'
import { CircleAlert, Download } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import FormTextArea from '@/components/ui/input/FormTextArea'
import { Label } from '@/components/ui/label'
import TimePickerModal from '@/components/ui/timepicker'
import PickTimeButton from '@/public/icons/pick-time-btn.svg'
import {
  getCXiDTRAdmissionRequestDetail,
  updateCXiDTRAdmissionRequestDetail,
} from '@/services/dtrXCXiService'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import { ADMIN_DTR_STATUS, COLOR_CODE } from '@/utils/fixtures'
import { downloadFileFromAzureBlob } from '@/utils/stringHelper'
import { AdminDtrAdmissionSchema } from '@/validators/adminDtrAdmissionSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const DtrAdmissionDetailPage = () => {
  const defaultValues = useMemo(
    () => ({
      roomNo: '-',
      noteToHospital: '',
      status: 0,
      timeSlotId: 0,
    }),
    [],
  )

  const router = useRouter()
  const admissionId: string = router.query.id as string
  const [admissionInfo, setAdmissionInfo] = useState<AdminDtrAdmission | null>(
    null,
  )
  const [serverStatus, setServerStatus] = useState<
    { label: string; value: string }[]
  >([])
  const [isVisible, setIsVisible] = useState(false)
  const [selectedTime, setSelectedTime] = useState<AdminDtrAvailableTimeSlots>(
    {} as AdminDtrAvailableTimeSlots,
  )
  const [availableTimeSlots, setAvailableTimeSlots] = useState<
    AdminDtrAvailableTimeSlots[]
  >([])
  const [isLoading, setIsLoading] = useState(false)
  const [canSubmit, setCanSubmit] = useState<boolean>(false)
  const statusCanSubmit = [
    ADMIN_DTR_STATUS.RESERVED,
    ADMIN_DTR_STATUS.PENDING,
    ADMIN_DTR_STATUS.APPROVED,
  ]

  const {
    control,
    getValues,
    formState: { isDirty, isSubmitting, errors },
    setValue,
    handleSubmit,
  } = useForm<AdminDtrAdmissionFulfillmentForm>({
    defaultValues,
    resolver: zodResolver(AdminDtrAdmissionSchema),
    mode: 'all',
    reValidateMode: 'onChange',
  })

  useEffect(() => {
    const fetchData = async (admissionId: string) => {
      setIsLoading(true)
      try {
        const { data } = await getCXiDTRAdmissionRequestDetail(admissionId)

        setAdmissionInfo(data)
        setAvailableTimeSlots(data.timeSlots)

        const serverStatuses = data.serviceRequestStatuses.map(status => ({
          label: status.description,
          value: status.code.toString(),
        }))

        if (serverStatuses) {
          setServerStatus(serverStatuses)
          setValue('status', data.status as number, {
            shouldDirty: false,
            shouldValidate: true,
          })
          setValue('roomNo', data.roomNo ?? '-', { shouldDirty: false })
          setValue('notes', data.notes, {
            shouldDirty: false,
          })
          setValue('timeSlotId', data?.admissionTimeId, { shouldDirty: false })

          const selectedSlot = data.timeSlots.find(
            slot => slot.timeSlotId === data.admissionTimeId,
          )

          if (selectedSlot) {
            setSelectedTime(selectedSlot)
          }

          setCanSubmit(statusCanSubmit.includes(data?.status as number))
        } else {
          setServerStatus([])
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    if (admissionId) {
      fetchData(admissionId)
    }
  }, [admissionId])

  useEffect(() => {
    if (!isEmpty(selectedTime)) {
      setValue('timeSlotId', selectedTime?.timeSlotId, { shouldDirty: true })
    }
  }, [selectedTime])

  const handleSetSelectedTime = (value: number) => {
    const selectedSlot = availableTimeSlots.find(
      slot => slot.timeSlotId === value,
    )
    if (selectedSlot) {
      setSelectedTime(selectedSlot)
    }
    setIsVisible(value => !value)
  }

  const handleUpdateChanges = async () => {
    setIsLoading(true)
    const formObject: AdminDtrAdmissionFulfillmentForm = getValues()

    try {
      const payload = {
        ...formObject,
        status: Number(formObject.status),
        requestId: Number(admissionId),
      }
      const { data, isSuccess, errorMessage } =
        await updateCXiDTRAdmissionRequestDetail(payload)

      if (isSuccess) {
        toast.success(data)
        router.back()
      } else {
        toast.error(errorMessage)
      }

      setIsLoading(false)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Update DTR Request Detail error: ',
        error?.message ?? 'An error occurred',
      )
      throw error
    }
  }

  return (
    <>
      <TimePickerModal
        timeSlots={availableTimeSlots}
        onSelected={handleSetSelectedTime}
        isVisible={isVisible}
        selectedTime={selectedTime.timeSlotId}
        selectedDate={admissionInfo?.admissionDate}
      />
      <ContentContainer
        title=""
        className="content-container"
        isBackHidden={false}
        hasTitleButton={false}
        contentClassName="px-6 pt-4 pb-9">
        <div className="flex flex-col gap-8">
          <p className="h3-bold text-textTertiary text-right">
            DTR Admission Management
          </p>
          <p className="h3-bold text-darkLabel">
            Request #{admissionInfo?.requestNo}
          </p>

          <div className="flex flex-row justify-between items-start gap-3">
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Request #</p>
              <p className="h5-regular text-textPrimary">
                {admissionInfo?.requestNo}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Patient Name</p>
              <p className="h5-regular text-textPrimary">
                {admissionInfo?.patientName}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Mobile Number</p>
              <p className="h5-regular text-textPrimary">
                {admissionInfo?.mobileNo}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Site</p>
              <p className="h5-regular text-textPrimary">
                {admissionInfo?.site as string}
              </p>
            </div>
          </div>

          <div className="flex flex-row justify-between items-start gap-3">
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Admission Date</p>
              <p className="h5-regular text-textPrimary">
                {!isUndefined(admissionInfo?.admissionDate) &&
                  formatDateTime(
                    new Date(admissionInfo?.admissionDate),
                    'MMMM d, yyyy',
                  )}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Admission Time</p>
              <div className="flex flex-row">
                <p className="h5-regular text-textPrimary relative">
                  {isEmpty(selectedTime)
                    ? '-'
                    : `${convertMilitaryTimeString(selectedTime.startTime)}-${convertMilitaryTimeString(selectedTime.endTime)}`}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto"
                  disabled={isLoading}
                  onClick={() => setIsVisible(value => !value)}>
                  <Image
                    src={PickTimeButton}
                    alt="time Icon"
                    width={100}
                    height={100}
                  />
                </Button>
              </div>
              {errors.timeSlotId?.message && isEmpty(selectedTime) && (
                <div className="flex flex-row gap-1.5 text-error-500 text-xs mt-2">
                  <CircleAlert
                    size={16}
                    fill="white"
                    stroke={COLOR_CODE.ERROR_500}
                  />
                  <p>{errors.timeSlotId?.message}</p>
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Attending Physician</p>
              <p className="h5-regular text-textPrimary">
                {admissionInfo?.attendingPhysician}
              </p>
            </div>
          </div>

          <div>
            <p className="h6-bold text-textPrimary">Admitting Diagnosis</p>
            <p className="h5-regular text-textPrimary">
              {admissionInfo?.admissionDiagnosis}
            </p>
          </div>

          <div>
            <p className="h6-bold text-textPrimary">Note to the Hospital</p>
            <p className="h5-regular text-textPrimary">
              {admissionInfo?.noteToHospital}
            </p>
          </div>

          <div className="flex flex-row gap-10">
            <div className="flex-1 flex flex-row">
              <div className="flex-1">
                <p className="h6-bold text-textPrimary">Type of Room</p>
                <p className="h5-regular text-textPrimary">
                  {admissionInfo?.typeOfRoom}
                </p>
              </div>
              <div className="flex-1">
                <Label className="h6-bold text-textPrimary">Room #</Label>
                <Controller
                  control={control}
                  name="roomNo"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <FormInput
                      id="roomNo"
                      label=""
                      className="mt-2"
                      isFloatingLabel={false}
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                      error={errors?.roomNo?.message}
                    />
                  )}
                />
              </div>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">DTR Order Form</p>
              {!isEmpty(admissionInfo?.orderFiles) ? (
                <div className="flex flex-col gap-3 shadow-lg rounded-lg p-4 mb-4">
                  {admissionInfo?.orderFiles.map((order, index) => {
                    return (
                      <div
                        key={index}
                        className="flex flex-row justify-between items-center">
                        <p className="h6-semibold text-textPrimary">
                          {order.fileName}
                        </p>
                        <Button
                          variant="secondary"
                          size="lg"
                          className="bg-grey-50 rounded-full body-bold text-textPrimary"
                          onClick={() =>
                            downloadFileFromAzureBlob(
                              order.fileNameUri,
                              order.fileName,
                            )
                          }>
                          <Download size={20} strokeWidth={2} /> Download File
                        </Button>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="h5-regular text-textPrimary">
                  No file/s available
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-row gap-10">
            <div className="w-1/3">
              <Label className="h6-bold text-textPrimary">Status</Label>
              <Controller
                control={control}
                name="status"
                render={({ field: { onChange, value } }) => (
                  <FormSelect
                    id="status"
                    label=""
                    isFloatingLabel={false}
                    options={serverStatus}
                    value={value}
                    onChange={(value: string) => onChange(Number(value))}
                  />
                )}
              />
            </div>
            <div className="w-2/3">
              <Label className="h6-bold text-textPrimary">Note</Label>
              <Controller
                control={control}
                name="notes"
                render={({ field: { onChange, value } }) => (
                  <FormTextArea
                    id="note"
                    placeholder="Enter note"
                    isFloatingLabel={false}
                    rows={6}
                    className="resize-none bg-white mt-2"
                    showCounter={true}
                    maxLength={450}
                    value={value}
                    onChange={onChange}
                  />
                )}
              />
            </div>
          </div>
          <SubmitButton
            variant="default"
            size="lg"
            onClick={handleSubmit(handleUpdateChanges)}
            disabled={isLoading || !isDirty || isSubmitting || !canSubmit}
            loading={isLoading}
            className={clsx({
              '!bg-disabled': isLoading,
            })}>
            Update
          </SubmitButton>
        </div>
      </ContentContainer>
    </>
  )
}

export default DtrAdmissionDetailPage
