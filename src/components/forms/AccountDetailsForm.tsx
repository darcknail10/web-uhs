/*
 * Created Date: January 13th 2025, 6:33:29 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: July 25th 2025, 8:14:44 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import Cookies from 'universal-cookie'
import { Button } from '@/components/ui/button'
import { useToast } from '@/context/ToastProvider'
import AvatarPlaceholder from '@/public/images/avatar.svg'
import CameraIcon from '@/public/images/camera.svg'
import doctorDetailStore from '@/state/doctorDetailStore'
import useProfileStore from '@/state/useProfileStore'
import { convertHeicToJpeg } from '@/utils/convertHeicToJpeg'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ALLOWED_FILE_FORMAT,
  ALLOWED_TYPES,
  DATETIME_FORMAT,
  GENDER_OPTIONS,
  IMAGE_TYPES_TO_CONVERT,
  UHS_SESSION,
  USER_ROLES,
} from '@/utils/fixtures'
import { dataURLtoFile } from '@/utils/stringHelper'
import {
  AccountDoctorProfileSchema,
  AccountProfileSchema,
} from '@/validators/accountProfileSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import Avatar from '../ui/avatar/Avatar'
import SubmitButton from '../ui/button/SubmitButton'
import DatePicker from '../ui/input/DatePicker'
import FormInput from '../ui/input/FormInput'
import FormSelect from '../ui/input/FormSelect'
import UploadImageModal from '../ui/modal/ImageUploadModal'
import WebCamModal from '../ui/webCamera/WebCameraModal'

type FieldNameType =
  | 'firstName'
  | 'middleName'
  | 'lastName'
  | 'gender'
  | 'emailAddress'
  | 'contactNo'
  | 'userName'
  | 'birthdate'
  | 'doctorCode'
  | 'nationality'
  | 'title'
  | 'ptrNumber'
  | 's2Number'
  | 'mainSpeciality'
  | 'subSpeciality'
  | 'others'
  | 'prcLicenseExpiry'
  | 'prcLicenseExpirationDaysLeft'
  | 'phicAccreditationExpiry'
  | 'phicAccreditationExpirationDaysLeft'
type FormItem = { fieldName: FieldNameType; label: string }

type PropsType = {
  userProfileData: AccountProfileDataType | IDoctorProfile
  onSave: (_file: ProfileImageType, others?: string | string[]) => Promise<void>
}

const AccountDetailsForm = ({
  userProfileData,
  onSave,
}: PropsType): React.ReactElement => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isCamera, setIsCamera] = useState(false)
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false)
  const [userImage, setUserImage] = useState<string | null | undefined>(null)
  const [isDisabled, setIsDisabled] = useState<boolean>(true)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const cookies = new Cookies()
  const session = cookies.get(UHS_SESSION)
  const role = session?.user?.role

  const { showToast } = useToast()
  const formFields: FormItem[] = [
    { fieldName: 'firstName', label: 'First Name' },
    { fieldName: 'middleName', label: 'Middle Name' },
    { fieldName: 'lastName', label: 'Last Name' },
    { fieldName: 'gender', label: 'Gender' },
    { fieldName: 'birthdate', label: 'Birthday' },
    { fieldName: 'emailAddress', label: 'Email Address' },
    { fieldName: 'contactNo', label: 'Mobile Number' },
    { fieldName: 'userName', label: 'Username' },
  ]
  // For Doctors only
  const formFieldsDoctor: FormItem[] = [
    { fieldName: 'doctorCode', label: 'Doctor Code' },
    { fieldName: 'nationality', label: 'Nationality' },
    { fieldName: 'title', label: 'Title' },
    { fieldName: 'ptrNumber', label: 'PTR Number' },
    { fieldName: 's2Number', label: 'S2 Number' },
    { fieldName: 'mainSpeciality', label: 'Main Speciality' },
    { fieldName: 'subSpeciality', label: 'Sub Speciality' },
    { fieldName: 'others', label: 'Others' },
    { fieldName: 'prcLicenseExpiry', label: 'PRC License Expiry' },
    {
      fieldName: 'phicAccreditationExpiry',
      label: 'PHIC Accreditation Expiry',
    },
  ]

  const isDoctor: boolean = role === USER_ROLES.DOCTOR
  let getformFields = formFields
  const userInfo = {
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    birthdate: undefined,
    emailAddress: '',
    contactNo: '',
    userName: '',
  }
  const doctorInfo = {
    doctorCode: '',
    nationality: '',
    title: '',
    ptrNumber: '',
    s2Number: '',
    mainSpeciality: '',
    subSpeciality: '',
    others: '',
    prcLicenseExpiry: '',
    prcLicenseExpirationDaysLeft: '',
    phicAccreditationExpiry: '',
    phicAccreditationExpirationDaysLeft: '',
  }
  if (isDoctor) {
    getformFields = [...formFields, ...formFieldsDoctor]
  }

  const defaultValues = useMemo(
    () => (isDoctor ? { ...userInfo, ...doctorInfo } : { ...userInfo }),
    [],
  )
  const { control, reset, watch } = useForm<
    AccountProfileDataType & IDoctorProfile
  >({
    defaultValues,
    resolver: zodResolver(
      isDoctor ? AccountDoctorProfileSchema : AccountProfileSchema,
    ),
  })

  const { setOthers } = doctorDetailStore()

  const { setProfileImg, getProfileImg } = useProfileStore()

  const [originalOthers, setOriginalOthers] = useState('')

  const othersValue = watch('others')

  const router = useRouter()

  useEffect(() => {
    if (othersValue && othersValue?.trim() !== originalOthers?.trim()) {
      setIsDisabled(false)
    }
  }, [othersValue, originalOthers])

  const hasCustomImage = useRef(false)
  useEffect(() => {
    if (userProfileData) {
      const initialAvatar = userProfileData.avatar || userProfileData.iconUrl

      if (!hasCustomImage.current) {
        setUserImage(initialAvatar)
      }

      reset(userProfileData)

      if ('others' in userProfileData) {
        setOriginalOthers(userProfileData.others ?? '')
      }
    }
  }, [userProfileData])

  const onUploadPhoto = () => {
    setIsUploadModalOpen(false)
    fileInputRef?.current?.click()
  }
  const onTakePhoto = () => {
    setIsUploadModalOpen(false)
    setIsCameraModalOpen(true)
  }

  const getFileType = (name: string) => {
    if (!name) {
      return ''
    }

    const fileName = name.split('.') ?? []
    const fileExtension = fileName.length ? fileName[fileName.length - 1] : ''
    return 'image/' + fileExtension
  }

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event?.target?.files?.[0]

    setIsCamera(false)

    let fileType = ''
    if (target) {
      fileType = getFileType(target?.name)
    }

    if (target) {
      if (
        !ALLOWED_TYPES.includes(target.type) &&
        !ALLOWED_TYPES.includes(fileType)
      ) {
        showToast(
          'Only accepts .jpg/.jpeg, .png, .webp, .heic/.heif',
          '',
          'warning',
          'error',
          'close',
          'bottom-left',
        )
        return
      }
    }

    if (target) {
      const fileSizeInMB = target.size / (1024 * 1024)
      if (fileSizeInMB > 5) {
        showToast(
          'Maximum of 5mb file size allowed',
          '',
          'warning',
          'error',
          'close',
          'bottom-left',
        )
        if (fileInputRef.current) fileInputRef.current.value = ''
        return
      }
    }
    let file

    if (target) {
      if (
        IMAGE_TYPES_TO_CONVERT.includes(target.type) ||
        IMAGE_TYPES_TO_CONVERT.includes(fileType)
      ) {
        try {
          const convertedFile = await convertHeicToJpeg(target)
          file = convertedFile ? URL.createObjectURL(convertedFile) : null
        } catch (error) {
          console.error('HEIC conversion failed:', error)
          return
        }
      } else {
        file = URL.createObjectURL(target)
      }
    }
    if (file) {
      hasCustomImage.current = true
      setIsDisabled(false)
      setUserImage(file)
    }
  }

  const handleOnCameraSave = (image: string) => {
    hasCustomImage.current = true
    setUserImage(image)
    setIsDisabled(false)
    setIsCamera(true)
  }

  const handleSaveChanges = async () => {
    setIsLoading(true)
    const { Others } = router.query
    if (!isCamera && fileInputRef) {
      const file = fileInputRef.current?.files?.[0]

      if (file) {
        let fileToUpload = file
        const fileType = getFileType(file?.name) ?? ''
        if (
          IMAGE_TYPES_TO_CONVERT.includes(file.type) ||
          IMAGE_TYPES_TO_CONVERT.includes(fileType)
        ) {
          try {
            fileToUpload = await convertHeicToJpeg(file)
          } catch (error) {
            console.error('HEIC conversion failed:', error)
            setIsLoading(false)
            return
          }
        }
        setProfileImg(userImage)
        await onSave(fileToUpload)
      } else {
        await onSave(getProfileImg(), Others)
      }
      showToast(
        'Your Profile has been successfully updated',
        '',
        'check',
        'success',
        'close',
        'bottom-left',
      )
      setIsLoading(false)
      setIsDisabled(true)
    } else if (isCamera && userImage) {
      const file = dataURLtoFile(userImage, 'webcam-image.jpg')
      const formData = new FormData()
      formData.append('file', file)
      const fileToBeUploaded = formData.get('file')

      if (fileToBeUploaded) {
        await onSave(fileToBeUploaded, Others)
        showToast(
          'Your Profile has been successfully updated',
          '',
          'check',
          'success',
          'close',
          'bottom-left',
        )
        setProfileImg(userImage)
        setIsLoading(false)
        setIsDisabled(true)
      }
    } else {
      setIsLoading(false)
    }
  }

  const prcExpirationDays = (userProfileData as IDoctorProfile)
    .prcLicenseExpirationDaysLeft
  const phicExpirationDays = (userProfileData as IDoctorProfile)
    .phicAccreditationExpirationDaysLeft

  const handleDaysLeft = (expiryDay: string) => {
    return {
      'prc-phic-red': parseInt(expiryDay) < 30,
      'prc-phic-orange': parseInt(expiryDay) >= 30 && parseInt(expiryDay) <= 59,
      'prc-phic-yellow': parseInt(expiryDay) >= 60 && parseInt(expiryDay) <= 90,
    }
  }

  return (
    <>
      <input
        type="file"
        accept={ALLOWED_FILE_FORMAT}
        ref={fileInputRef}
        onChange={onFileChange}
        className="hidden"
      />
      <WebCamModal
        isWebCameraOpen={isCameraModalOpen}
        onSave={handleOnCameraSave}
        onSetLoadingDone={() => setIsCameraModalOpen(false)}
      />
      <UploadImageModal
        description="Accepted File format (.jpg/.jpeg, .png, .webp, .heic/.heif)"
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onTakePhoto={onTakePhoto}
        onUploadPhoto={onUploadPhoto}
        allowedFormats={ALLOWED_FILE_FORMAT}
      />
      <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
        <div className="w-full p-5 bg-white rounded-lg flex-col justify-start items-start gap-1 inline-flex">
          <div className="mb-4 w-full flex items-center justify-center flex-row">
            <Avatar
              className="-mb-10"
              src={userImage ? userImage : AvatarPlaceholder}
              height={120}
              width={120}
              hasBorder
              alt="Avatar"
            />
            <Button
              size="icon"
              className="absolute -mb-[120px] w-24 h-7 normal-case"
              onClick={() => setIsUploadModalOpen(!isUploadModalOpen)}>
              Update
              <Image
                alt="Camera icon"
                src={CameraIcon}
                className="w-[25px]"
                width={18}
                height={18}
              />
              {/* <Camera /> */}
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-3 w-full mt-1">
            {getformFields.map(formItem => {
              if (formItem.fieldName === 'birthdate') {
                return (
                  <div key={formItem.fieldName} className="col-span-1">
                    <Controller
                      control={control}
                      name={formItem.fieldName}
                      render={({ field: { onChange, value } }) => {
                        return (
                          <DatePicker
                            key={formItem.fieldName}
                            id="birthdate"
                            label={formItem.label}
                            value={value}
                            onChange={onChange}
                            isFloatingLabel={false}
                            isDisabled
                          />
                        )
                      }}
                    />
                  </div>
                )
              }

              if (formItem.fieldName === 'gender') {
                return (
                  <div key={formItem.fieldName} className="col-span-1">
                    <Controller
                      control={control}
                      name={formItem.fieldName}
                      render={({ field: { onChange, value } }) => {
                        return (
                          <FormSelect
                            id={formItem.fieldName}
                            label={formItem.label}
                            options={GENDER_OPTIONS}
                            value={value.charAt(0)}
                            onChange={onChange}
                            isDisabled
                          />
                        )
                      }}
                    />
                  </div>
                )
              }

              if (formItem.fieldName === 'others') {
                return (
                  <>
                    <div key={formItem.fieldName} className="col-span-1">
                      <Controller
                        control={control}
                        name={formItem.fieldName}
                        render={({ field: { onChange, value } }) => {
                          const handleOnChange = (inputValue: string) => {
                            setOthers(inputValue?.trim())
                            onChange(inputValue?.trim())
                          }
                          return (
                            <FormInput
                              id={formItem.fieldName}
                              label={formItem.label}
                              value={value ?? ''}
                              onChange={handleOnChange}
                              isFloatingLabel={false}
                              maxLength={100}
                            />
                          )
                        }}
                      />
                    </div>
                  </>
                )
              }

              if (formItem.fieldName === 'prcLicenseExpiry') {
                return (
                  <>
                    <div
                      key={formItem.fieldName}
                      className="flex justify-between items-start mt-6">
                      <div className="font-semibold text-sm text-black">
                        {formItem.label}
                      </div>
                      <div className="text-right">
                        <div className="text-black text-md font-medium">
                          {(userProfileData as IDoctorProfile).prcLicenseExpiry
                            ? formatDateTime(
                                new Date(
                                  (
                                    userProfileData as IDoctorProfile
                                  ).prcLicenseExpiry,
                                ),
                                DATETIME_FORMAT.MONTH_DAY_YEAR_SLASHES,
                              )
                            : 0}
                        </div>
                        <div
                          className={clsx(
                            'text-xs text-gray-500',
                            handleDaysLeft(prcExpirationDays),
                          )}>
                          {prcExpirationDays}
                        </div>
                      </div>
                    </div>
                  </>
                )
              }

              if (formItem.fieldName === 'phicAccreditationExpiry') {
                return (
                  <>
                    <div
                      key={formItem.fieldName}
                      className="flex justify-between items-start">
                      <div className="font-semibold text-sm text-black">
                        {formItem.label}
                      </div>
                      <div className="text-right">
                        <div className="text-black text-md font-medium">
                          {(userProfileData as IDoctorProfile)
                            .phicAccreditationExpiry
                            ? formatDateTime(
                                new Date(
                                  (
                                    userProfileData as IDoctorProfile
                                  ).phicAccreditationExpiry,
                                ),
                                DATETIME_FORMAT.MONTH_DAY_YEAR_SLASHES,
                              )
                            : 0}
                        </div>
                        <div
                          className={clsx(
                            'text-xs text-gray-500',
                            handleDaysLeft(phicExpirationDays),
                          )}>
                          {phicExpirationDays}
                        </div>
                      </div>
                    </div>
                  </>
                )
              }

              return (
                <div key={formItem.fieldName} className="col-span-1">
                  <Controller
                    control={control}
                    name={formItem.fieldName}
                    render={({ field: { onChange, value } }) => {
                      return (
                        <FormInput
                          id={formItem.fieldName}
                          label={formItem.label}
                          value={value ?? ''}
                          onChange={onChange}
                          isFloatingLabel={false}
                          disabled
                        />
                      )
                    }}
                  />
                </div>
              )
            })}
            <SubmitButton
              onClick={handleSaveChanges}
              disabled={isDisabled || isLoading}
              loading={isLoading}
              className={clsx({
                '!bg-disabled': isDisabled || isLoading,
              })}>
              Save Changes
            </SubmitButton>
          </div>
        </div>
      </div>
    </>
  )
}

export default AccountDetailsForm
