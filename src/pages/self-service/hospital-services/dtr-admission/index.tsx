/*
 * Created Date: January 29th 2025, 5:20:04 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 3rd 2025, 10:13:05 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { X } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import InfoButton from '@/components/ui/button/InfoButton'
import SubmitButton from '@/components/ui/button/SubmitButton'
import { Input } from '@/components/ui/input'
import AutoComplete from '@/components/ui/input/Autocomplete'
import FormSelect from '@/components/ui/input/FormSelect'
import FormTextArea from '@/components/ui/input/FormTextArea'
import CalendarModal from '@/components/ui/modal/CalendarModal'
import UploadImageModal from '@/components/ui/modal/ImageUploadModal'
import RequestProcessingModal from '@/components/ui/modal/RequestProcessingModal'
import WebCamModal from '@/components/ui/webCamera/WebCameraModal'
import { useToast } from '@/context/ToastProvider'
import { endpoints } from '@/lib/constants'
import CheckSuccessIcon from '@/public/icons/check-success.svg'
import PaperClipIcon from '@/public/icons/paper-clip.svg'
import PointerIcon from '@/public/icons/pointer-finger-chh-green.svg'
import AttendingPhysicianIcon from '@/public/icons/self-service/attending-physician.svg'
import CircleCalendarIcon from '@/public/icons/self-service/circle-calendar.svg'
import CircleDoorIcon from '@/public/icons/self-service/circle-door.svg'
import CircleSiteIcon from '@/public/icons/self-service/circle-site.svg'
import { getDoctorsDirectory } from '@/services/doctorService'
import { createDTRRequest, getPatientDTRData } from '@/services/dtrService'
import { getRooms } from '@/services/roomsService'
import { getSites } from '@/services/siteService'
import useAuthStore from '@/state/useAuthStore'
import { convertHeicToJpeg } from '@/utils/convertHeicToJpeg'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ALLOWED_FILE_FORMAT,
  BRANCH,
  BRANCH_LIST_ID,
  DATETIME_FORMAT,
  FILE_MIME_TYPES,
  IMAGE_MIME_TYPES,
  IMAGE_TYPES_TO_CONVERT,
  INVALID_FILE_FORMAT_ERROR_MESSAGE,
  PAGE_URL,
} from '@/utils/fixtures'
import { base64toFile } from '@/utils/stringHelper'

interface ISelectInputLayoutProps {
  icon: ReactNode
  children: ReactNode
}

interface RoomOption extends Option {
  siteId: string
}

const SelectInputLayout: React.FC<ISelectInputLayoutProps> = ({
  icon,
  children,
}: ISelectInputLayoutProps): ReactNode => (
  <div className="flex flex-row items-start gap-4 p-4 border-b">
    <div>{icon}</div>
    {children}
  </div>
)

const displayFileName = (fileString: File | string): string => {
  if (fileString instanceof File) {
    return fileString.name
  }

  return fileString.split(';')[0]
}

const DTRAdmission: React.FC = (): ReactNode => {
  const { user } = useAuthStore.getState()
  const router: NextRouter = useRouter()
  const roomId = router.query.roomId as string
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [appointmentDate, setAppointmentDate] = useState<Date | undefined>(
    undefined,
  )
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState<boolean>(false)
  const [dtrImage, setDtrImage] = useState<(string | File)[]>([])
  const [isDisabled, setIsDisabled] = useState<boolean>(true)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false)
  const [isRequestProcessingModalOpen, setIsRequestProcessingModalOpen] =
    useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [serviceRequestId, setServiceRequestId] = useState<string>('')
  const [rooms, setRooms] = useState<RoomOption[]>([])
  const [availableRooms, setAvailableRooms] = useState<RoomOption[]>([])
  const [sites, setSites] = useState<Option[]>([])
  const [doctors, setDoctors] = useState<Option[]>([])
  const [doctorValue, setDoctorValue] = useState<Option>()
  const [selectedSite, setSelectedSite] = useState<string>('')
  const maximumFileSize = 5
  const maximumFileNumber = 5
  const { showToast } = useToast()

  const defaultValues = useMemo(
    () => ({
      site: selectedSite,
      roomType: roomId || '',
      admittingDiagnosis: '',
      noteToHospital: '',
    }),
    [],
  )

  const { control, trigger, getValues } = useForm<DtrAdmissionFormDataType>({
    defaultValues,
  })

  const fetchRooms = async () => {
    const { data } = await getRooms({
      sortings: [
        {
          fieldName: 'description',
          direction: 'asc',
        },
      ],
      pagination: { pageNumber: 1, pageSize: 100 },
    })
    const rooms = data?.map((room: GetRoomsDetailsType) => ({
      label: room.description,
      value: room.roomId.toString(),
      siteId: room.siteId,
    }))
    setRooms(rooms)
    setAvailableRooms(rooms)
  }

  const fetchSite = async () => {
    const data = await getSites()
    const allowedSites = [
      BRANCH_LIST_ID[BRANCH.CEBU],
      BRANCH_LIST_ID[BRANCH.MANDAUE],
    ]
    const selectionSites = data?.filter(siteItem =>
      allowedSites.includes(siteItem.siteId),
    )

    setSites(
      selectionSites?.map((site: GetSiteDataResponseType) => ({
        label: site.siteName,
        value: site.siteId.toString(),
      })),
    )
  }

  const fetchPhysician = async () => {
    const { data }: GetDoctorsDirectoryResponseType = await getDoctorsDirectory(
      {
        pagination: {
          pageNumber: 1,
          pageSize: 1000,
        },
      },
    )

    setDoctors(
      data?.map((doctor: GetDoctorsDirectoryDetailsType) => ({
        value: doctor.doctorCode,
        label: doctor.doctorsName,
      })),
    )
  }

  useEffect(() => {
    const fetchData = async () => {
      fetchRooms()
      fetchSite()
      fetchPhysician()
    }
    fetchData()
  }, [])

  const onUploadPhoto = () => {
    setIsUploadModalOpen(false)
    fileInputRef?.current?.click()
  }

  const onTakePhoto = () => {
    setIsUploadModalOpen(false)
    setIsCameraModalOpen(true)
  }

  const handleOnSave = (image: string) => {
    setDtrImage(prevImages => [...prevImages, base64toFile(image)])
    setIsDisabled(false)
  }

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event?.target?.files || []

    if (target.length > maximumFileNumber) {
      showToast(
        'You can only upload up to 5 images.',
        '',
        'warning',
        'default',
        'close',
        'bottom-left',
      )
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    if (target.length > 0) {
      for (const extractFile of target) {
        const fileSizeInMB = extractFile.size / (1024 * 1024)

        let processedFile = extractFile
        if (
          IMAGE_TYPES_TO_CONVERT.includes(
            extractFile.type as FileUploadMediaMimeType,
          )
        ) {
          processedFile = await convertHeicToJpeg(extractFile)
        } else {
          processedFile = extractFile
        }

        if (fileSizeInMB > maximumFileSize) {
          showToast(
            'Maximum of 5mb file size allowed',
            null,
            'warning',
            'default',
            'close',
            'bottom-left',
          )
          if (fileInputRef.current) fileInputRef.current.value = ''
        } else if (
          !IMAGE_MIME_TYPES.includes(
            processedFile.type as FileUploadMediaMimeType,
          ) &&
          !FILE_MIME_TYPES.includes(
            processedFile.type as FileUploadFileMimeType,
          )
        ) {
          showToast(
            INVALID_FILE_FORMAT_ERROR_MESSAGE,
            null,
            'circleX',
            'default',
            'none',
            'bottom-left',
          )

          if (fileInputRef.current) fileInputRef.current.value = ''
        } else {
          if (dtrImage.length >= maximumFileNumber) {
            showToast(
              'You can only upload up to 5 images.',
              null,
              'warning',
              'error',
              'none',
              'bottom-left',
            )
            if (fileInputRef.current) fileInputRef.current.value = ''
            return
          }
          setDtrImage(prevImages => [...prevImages, processedFile])
          const formObject: DtrAdmissionFormDataType = getValues()
          if (
            dtrImage &&
            appointmentDate &&
            formObject.admittingDiagnosis.trim() &&
            doctorValue &&
            formObject.noteToHospital.trim() &&
            formObject.roomType &&
            formObject.site
          ) {
            setIsDisabled(false)
            return
          }
        }
      }
    }
  }

  const handleSaveChanges = async () => {
    setIsLoading(true)
    const formObject: DtrAdmissionFormDataType = getValues()

    if (
      !dtrImage ||
      !appointmentDate ||
      !formObject.admittingDiagnosis.trim() ||
      !doctorValue ||
      !formObject.noteToHospital.trim() ||
      !formObject.roomType ||
      !formObject.site
    ) {
      setErrorMessage('All fields must have a value.')
    } else {
      const { data }: CreateDTRResponseType = await createDTRRequest({
        doctorCode: doctorValue.value,
        noteToHospital: formObject.noteToHospital,
        admittingDiagnosis: formObject.admittingDiagnosis,
        dTRPhotos: dtrImage,
        appointmentDate: appointmentDate,
        roomID: formObject.roomType,
      })

      if (data?.hasData && data?.data.result !== 'OK') {
        showToast(
          'Error, you already have a pending DTR request.',
          '',
          'warning',
          'error',
          'close',
          'bottom-left',
        )
      } else {
        fetchPatientDTRData()
        setErrorMessage('')
        setIsRequestProcessingModalOpen(true)
      }
    }
    setIsLoading(false)
  }

  const fetchPatientDTRData = async () => {
    const { data } = await getPatientDTRData({
      patientId: user?.patientId ?? '',
      status: 1,
    })

    setServiceRequestId(data[0]?.dtrAdmission?.serviceRequestId)
  }

  const onRequestProcessingModalClose = () => {
    setIsRequestProcessingModalOpen(false)
    router.push(`${PAGE_URL.DTR_TRANSACTIONS}/${serviceRequestId}`)
  }

  const handleOnRoomInfoButtonClick = () => {
    const roomType = getValues('roomType')

    if (roomType) {
      window.open(`${endpoints.ROOMS}/${roomType}`, '_blank', 'noreferrer')
    }
  }
  const nextDate = new Date()
  nextDate.setDate(nextDate.getDate() + 2)

  const handleValidateChange = () => {
    const formObject: DtrAdmissionFormDataType = getValues()
    if (
      dtrImage.length !== 0 &&
      !!appointmentDate &&
      formObject.admittingDiagnosis !== '' &&
      !!doctorValue &&
      formObject.noteToHospital !== '' &&
      !!formObject.roomType &&
      !!formObject.site
    ) {
      return setIsDisabled(false)
    }
    return setIsDisabled(true)
  }
  return (
    <>
      <RequestProcessingModal
        isOpen={isRequestProcessingModalOpen}
        onClose={onRequestProcessingModalClose}
      />

      <CalendarModal
        setDate={setAppointmentDate}
        date={appointmentDate}
        isOpen={isCalendarModalOpen}
        onClose={() => setIsCalendarModalOpen(false)}
        setChange={() => handleValidateChange()}
      />

      <Input
        id="dtrImage"
        type="file"
        accept={ALLOWED_FILE_FORMAT}
        ref={fileInputRef}
        onChange={onFileChange}
        className="hidden"
        multiple
      />

      <WebCamModal
        isWebCameraOpen={isCameraModalOpen}
        onSave={handleOnSave}
        onSetLoadingDone={() => setIsCameraModalOpen(false)}
      />

      <UploadImageModal
        title="Attach DTR Order"
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onTakePhoto={onTakePhoto}
        onUploadPhoto={onUploadPhoto}
        allowedFormats={ALLOWED_FILE_FORMAT}
      />

      <ContentContainer
        title="DTR Admission"
        hasTitleButton={false}
        className="content-container"
        contentClassName="px-6 pt-4 pb-9 gap-3">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 p-4">
            <h6 className="h6-regular text-grey-500">
              Enjoy a smooth and seamless hospital admission process.
            </h6>

            <div className="flex flex-col">
              <h6>
                Choose Admission Date <span className="text-red-500">*</span>
              </h6>
              <SelectInputLayout
                icon={
                  <Image
                    src={CircleCalendarIcon}
                    alt=""
                    width={30}
                    height={30}
                  />
                }>
                <div className="flex flex-col gap-1">
                  <p className="bodysub-bold">Admission Date</p>
                  <p className="bodysub-bold">
                    {appointmentDate
                      ? `${formatDateTime(appointmentDate, DATETIME_FORMAT.MONTHNAME_DAY_YEAR)}`
                      : '-'}
                  </p>
                  <Button
                    variant="plain"
                    className="flex flex-row items-center gap-1 hover:cursor-pointer w-fit px-0"
                    onClick={() => setIsCalendarModalOpen(true)}>
                    <div>
                      <Image src={PointerIcon} alt="" width={15} height={15} />
                    </div>
                    <h6 className="text-primary">Pick Date</h6>
                  </Button>
                </div>
              </SelectInputLayout>

              <SelectInputLayout
                icon={
                  <Image
                    src={AttendingPhysicianIcon}
                    alt=""
                    width={30}
                    height={30}
                  />
                }>
                <div className="w-full">
                  <AutoComplete
                    label="Attending Physician"
                    required
                    options={doctors}
                    placeholder="Search for doctor"
                    emptyMessage="Oops! No results found. Try adjusting your search or exploring other options."
                    value={doctorValue}
                    setValue={selectedValue => setDoctorValue(selectedValue)}
                  />
                </div>
              </SelectInputLayout>

              <SelectInputLayout
                icon={
                  <Image src={CircleSiteIcon} alt="" width={30} height={30} />
                }>
                <div className="w-full">
                  <Controller
                    control={control}
                    name="site"
                    render={({ field: { onChange, value } }) => {
                      const handleChange = (newValue: string) => {
                        const newSite: string = newValue
                          ?.trim()
                          ?.replaceAll(' ', '')
                        onChange(newSite)
                        setSelectedSite(newSite)

                        trigger('site')
                        setAvailableRooms(
                          rooms
                            ? rooms.filter(
                                room => room.siteId.toString() === newValue,
                              )
                            : [],
                        )
                        handleValidateChange()
                      }

                      return (
                        <FormSelect
                          id="site"
                          label="Site"
                          placeholder="Select"
                          options={sites}
                          value={selectedSite || value}
                          onChange={handleChange}
                          isFloatingLabel={false}
                          required
                        />
                      )
                    }}
                  />
                </div>
              </SelectInputLayout>

              <SelectInputLayout
                icon={
                  <Image src={CircleDoorIcon} alt="" width={30} height={30} />
                }>
                <div className="w-full">
                  <Controller
                    control={control}
                    name="roomType"
                    render={({ field: { onChange, value } }) => {
                      const handleOnChange = (inputValue: string) => {
                        onChange(inputValue)

                        // set value of site dropdown based on selected room
                        const selectedRoom: RoomOption | undefined =
                          availableRooms.find(
                            (item: RoomOption) => item.value === inputValue,
                          )
                        if (selectedRoom) {
                          setSelectedSite(selectedRoom.siteId)
                        }

                        handleValidateChange()
                      }
                      return (
                        <FormSelect
                          id="roomType"
                          label="Type of Room"
                          placeholder="Select"
                          options={availableRooms}
                          value={value}
                          onChange={handleOnChange}
                          isFloatingLabel={false}
                          required
                          labelIcon={
                            <InfoButton
                              className={clsx({
                                hidden: !getValues('roomType'),
                              })}
                              onClick={handleOnRoomInfoButtonClick}
                              width={10}
                              height={10}
                            />
                          }
                        />
                      )
                    }}
                  />
                </div>
              </SelectInputLayout>
            </div>

            <Controller
              control={control}
              name="admittingDiagnosis"
              render={({ field: { onChange, value } }) => {
                const handleOnChange = (inputValue: string) => {
                  onChange(inputValue)
                  handleValidateChange()
                }
                return (
                  <FormTextArea
                    id="admittingDiagnosis"
                    label="Admitting Diagnosis"
                    placeholder="Type admitting diagnosis here"
                    value={value}
                    onChange={handleOnChange}
                    isFloatingLabel={false}
                    required
                    rows={6}
                    className="resize-none"
                    showCounter={true}
                    maxLength={450}
                  />
                )
              }}
            />

            <Controller
              control={control}
              name="noteToHospital"
              render={({ field: { onChange, value } }) => {
                const handleOnChange = (inputValue: string) => {
                  onChange(inputValue)
                  handleValidateChange()
                }
                return (
                  <FormTextArea
                    id="noteToHospital"
                    label="Note to the Hospital"
                    placeholder="Type note to the hospital here"
                    value={value}
                    onChange={handleOnChange}
                    isFloatingLabel={false}
                    required
                    rows={6}
                    className="resize-none"
                    showCounter={true}
                    maxLength={450}
                  />
                )
              }}
            />

            {dtrImage.length > 0 && (
              <div className="flex flex-col gap-4">
                {dtrImage.map((image, index) => (
                  <div
                    key={index}
                    className="flex flex-row justify-between items-center w-full">
                    <div className="flex flex-row gap-2">
                      <h6>{displayFileName(image)}</h6>
                      <Image
                        src={CheckSuccessIcon}
                        alt=""
                        width={30}
                        height={30}
                      />
                    </div>
                    <Button
                      variant="plain"
                      onClick={() => {
                        setDtrImage(prevImages =>
                          prevImages.filter((_, i) => i !== index),
                        )
                        if (dtrImage.length <= 1) {
                          setIsDisabled(true)
                        }
                      }}>
                      <X stroke="red" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            <Button
              variant="ghost"
              className="flex flex-row gap-2 rounded font-poppins-bold normal-case w-full"
              onClick={() => setIsUploadModalOpen(true)}
              disabled={dtrImage.length === maximumFileNumber}>
              <Image src={PaperClipIcon} alt="" width={10} height={10} />
              <p>
                Attach DTR Order <span className="text-red-500">*</span>{' '}
              </p>
            </Button>

            {errorMessage ? (
              <p className="text-red-500">
                <span className="font-poppins-bold">*</span>
                {errorMessage}
              </p>
            ) : undefined}
          </div>

          <SubmitButton
            onClick={handleSaveChanges}
            disabled={isDisabled || isLoading}
            loading={isLoading}
            className="h-12 pt-4">
            Submit Request
          </SubmitButton>
        </div>
      </ContentContainer>
    </>
  )
}

export default DTRAdmission
