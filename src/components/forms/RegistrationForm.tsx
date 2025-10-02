/*
 * Created Date: January 8th 2025, 6:50:59 pm
 * Author: Kirby Lopez
 * Last Modified: June 30th 2025, 2:10:33 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useToast } from '@/context/ToastProvider'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import {
  registerUser,
  REGISTRATION_ERROR_MESSAGES,
} from '@/services/registrationService'
import { resendOtp, verifyOtp } from '@/services/registrationService'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'
import {
  formatDateToISOString,
  getOldestBirthday,
  getToday,
} from '@/utils/datetimeHelper'
import {
  DATETIME_FORMAT,
  GENDER_OPTIONS,
  MAX_LENGTH,
  MIN_LENGTH,
  PAGE_HEADER,
  PAGE_URL,
  VERIFY_OTP_TYPE,
} from '@/utils/fixtures'
import RegistrationSchema from '@/validators/registrationSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import { Checkbox } from '../ui/checkbox'
import DatePicker from '../ui/input/DatePicker'
import FormInput from '../ui/input/FormInput'
import FormSelect from '../ui/input/FormSelect'
import { PhoneInput } from '../ui/input/PhoneInput'
import NoPatientRecordModal from '../ui/modal/NoPatientRecordModal'
import TermsAndConditionsModal from '../ui/modal/TermsAndConditionsModal'
import PasswordValidation from '../ui/validation/PasswordValidation'

const RegistrationForm = () => {
  const { showToast } = useToast()
  const router: NextRouter = useRouter()
  const [isTermsModalOpen, setIsTermsModalOpen] = useState<boolean>(false)
  const [isNoPatientRecordModalOpen, setIsNoPatientRecordModalOpen] =
    useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const setType = useVerifyOtpStore(state => state.setType)
  const setOtpValue = useVerifyOtpStore(state => state.setValue)
  const resetTimer = useVerifyOtpStore(state => state.resetTimer)
  const setAction = useVerifyOtpStore(state => state.setAction)
  const setGoToPage = useVerifyOtpStore(state => state.setGoToPage)
  const setToastMessage = useVerifyOtpStore(state => state.setToastMessage)
  const setOtpApiToUse = useVerifyOtpStore(state => state.setOtpApiToUse)
  const setResetOtpApiToUse = useVerifyOtpStore(
    state => state.setResetOtpApiToUse,
  )

  const defaultValues = useMemo(
    () => ({
      firstName: '',
      middleName: '',
      lastName: '',
      suffix: '',
      gender: '',
      birthday: undefined,
      emailAddress: '',
      mobileNumber: {
        countryCode: PH_COUNTRY_CODE,
        number: '',
      },
      username: '',
      password: '',
      confirmPassword: '',
      termsAndConditions: false,
    }),
    [],
  )

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting, errors, isSubmitted, isValid },
    trigger,
    setError,
    clearErrors,
  } = useForm<RegistrationFormDataType>({
    defaultValues,
    resolver: zodResolver(RegistrationSchema),
    reValidateMode: 'onChange',
    mode: 'onChange',
  })

  const handleFormSubmit = async (
    form: RegistrationFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()
    setIsLoading(true)

    const { message, validatedOtpId } = await registerUser({
      ...form,
      birthDate: form.birthday
        ? formatDateToISOString(form.birthday)
        : undefined,
      mobileNumber: `${form.mobileNumber.countryCode}${form.mobileNumber.number}`,
      email: form.emailAddress,
      userName: form.username,
    })

    if (!validatedOtpId) {
      if (message === REGISTRATION_ERROR_MESSAGES.accountAlreadyExists) {
        setIsLoading(false)
        showToast(
          'User already exist',
          '',
          'warning',
          'error',
          'close',
          'bottom-left',
        )
        return
      }

      if (message === REGISTRATION_ERROR_MESSAGES.usernameAlreadyTaken) {
        setIsLoading(false)
        setError('username', {
          type: 'manual',
          message: 'Existing Username',
        })
        return
      }

      if (message === REGISTRATION_ERROR_MESSAGES.accountDoesnotExists) {
        setIsLoading(false)
        setIsNoPatientRecordModalOpen(true)
        return
      }

      setIsLoading(false)
      showToast(message, '', 'warning', 'error', 'close', 'bottom-left')

      return
    }

    if (validatedOtpId) {
      setGoToPage(PAGE_URL.HOME)
      setToastMessage('User successfully created')
      setOtpApiToUse((otp, newOtpId) => {
        return verifyOtp({
          otp,
          id: Number(newOtpId) === 0 ? validatedOtpId : newOtpId,
        })
      })
      setResetOtpApiToUse(() => {
        return resendOtp(validatedOtpId)
      })
      setType(VERIFY_OTP_TYPE.MOBILE as VerifyOtpType)
      setOtpValue({
        countryCode: form?.mobileNumber?.countryCode,
        number: form?.mobileNumber?.number,
        otpID: validatedOtpId,
      })
      setAction('verify')
      resetTimer()

      showToast(
        'User successfully created. Mobile confirmation has been sent.',
        '',
        'check',
        'success',
        'none',
        'bottom-left',
      )

      setTimeout(() => {
        toast.dismiss()
        router.push(PAGE_URL.VERIFY_OTP)
      }, 2500)
    }
  }

  const handleTermsLinkClick = (event: React.MouseEvent) => {
    event.preventDefault()
    setIsTermsModalOpen(true)
  }

  const handleTermsChange = (value: boolean) => {
    setValue('termsAndConditions', value)
    setIsTermsModalOpen(false)
    trigger('termsAndConditions')
  }

  const renderFormInput = (
    name: keyof Omit<
      RegistrationFormDataType,
      'birthday' | 'mobileNumber' | 'termsAndConditions'
    >,
    label: string,
    type: string,
    placeholder: string,
    additionalProps = {},
    colSpan = 'col-span-1',
  ) => (
    <div className={colSpan}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value, onBlur } }) => (
          <FormInput
            id={name}
            label={label}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            isFloatingLabel={false}
            error={errors[name]?.message}
            {...additionalProps}
          />
        )}
      />
    </div>
  )

  const isDirty = Object.keys(watch()).every(key =>
    key === 'suffix' ? true : watch(key as keyof RegistrationFormDataType),
  )

  return (
    <>
      <div className="flex flex-col w-full p-5 bg-card rounded-lg justify-start items-start gap-6">
        <form
          className="grid grid-cols-2 gap-3 w-full"
          onSubmit={handleSubmit(handleFormSubmit)}>
          {renderFormInput(
            'firstName',
            'First Name',
            'text',
            'Enter your first name',
            { maxLength: MAX_LENGTH.FIRST_NAME, required: true },
            'col-span-1',
          )}
          {renderFormInput(
            'middleName',
            'Middle Name',
            'text',
            'Enter your middle name',
            { maxLength: MAX_LENGTH.MIDDLE_NAME, required: true },
            'col-span-1',
          )}
          {renderFormInput(
            'lastName',
            'Last Name',
            'text',
            'Enter your last name',
            { maxLength: MAX_LENGTH.LAST_NAME, required: true },
            'col-span-1',
          )}
          {renderFormInput(
            'suffix',
            'Suffix',
            'text',
            'Enter your suffix',
            {
              maxLength: MAX_LENGTH.SUFFIX,
            },
            'col-span-1',
          )}
          <div className="col-span-1">
            <Controller
              control={control}
              name="gender"
              render={({ field: { onChange, value } }) => (
                <FormSelect
                  id="gender"
                  label="Gender"
                  options={GENDER_OPTIONS}
                  value={value}
                  onChange={onChange}
                  placeholder="Select gender"
                  isFloatingLabel={false}
                  required
                  error={errors.gender?.message}
                />
              )}
            />
          </div>
          <div className="col-span-1">
            <Controller
              control={control}
              name="birthday"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  id="birthday"
                  label="Birthday"
                  placeholder="mm-dd-yyyy"
                  dateFormat={DATETIME_FORMAT.MONTH_DAY_YEAR}
                  value={value}
                  onChange={onChange}
                  disabled={{ after: new Date() }}
                  isFloatingLabel={false}
                  required
                  error={errors.birthday?.message}
                  captionLayout="dropdown-buttons"
                  fromMonth={getOldestBirthday()}
                  toMonth={getToday()}
                />
              )}
            />
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="mobileNumber"
              render={({ field: { onChange, value } }) => (
                <PhoneInput
                  id="mobileNumber"
                  label="Mobile Number"
                  value={value}
                  onChange={onChange}
                  maxLength={MAX_LENGTH.MOBILE_NUMBER}
                  required
                  error={
                    errors.mobileNumber?.message ??
                    errors.mobileNumber?.number?.message
                  }
                />
              )}
            />
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="emailAddress"
              render={({ field: { onChange, value } }) => {
                const handleChange = (newValue: string) => {
                  onChange(newValue?.trim()?.replaceAll(' ', ''))
                  trigger('emailAddress')
                }

                return (
                  <FormInput
                    id="emailAddress"
                    label="Email Address"
                    placeholder="Enter your email address"
                    type="emailAddress"
                    value={value}
                    onChange={handleChange}
                    maxLength={MAX_LENGTH.EMAIL_ADDRESS}
                    isFloatingLabel={false}
                    required
                    error={errors.emailAddress?.message}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-2">
            <div className="col-span-2">
              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, value } }) => {
                  const handleChange = (newValue: string) => {
                    onChange(newValue?.trim()?.replaceAll(' ', ''))
                    if (newValue) trigger('username')
                    else if (!isSubmitted) clearErrors('username')
                  }

                  return (
                    <FormInput
                      id="username"
                      label="Username"
                      placeholder="Enter your desired username"
                      type="username"
                      value={value}
                      onChange={handleChange}
                      minLength={MIN_LENGTH.USERNAME}
                      maxLength={MAX_LENGTH.USERNAME}
                      isFloatingLabel={false}
                      required
                      error={errors.username?.message}
                    />
                  )
                }}
              />
            </div>
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => {
                const handleChange = (newValue: string) => {
                  onChange(newValue?.trim()?.replaceAll(' ', ''))
                  if (watch('confirmPassword')) trigger('confirmPassword')
                }

                return (
                  <div className="flex flex-col gap-3">
                    <FormInput
                      id="password"
                      label="Create Password"
                      placeholder="Enter your password"
                      type="password"
                      value={value}
                      onChange={handleChange}
                      minLength={MIN_LENGTH.PASSWORD}
                      maxLength={MAX_LENGTH.PASSWORD}
                      isFloatingLabel={false}
                      required
                      isPasswordField
                      error={errors.password?.message}
                      showError={false}
                    />
                    <PasswordValidation password={value} />
                  </div>
                )
              }}
            />
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, value } }) => {
                const handleChange = (newValue: string) => {
                  onChange(newValue?.trim()?.replaceAll(' ', ''))
                  trigger('confirmPassword')
                }

                return (
                  <FormInput
                    id="confirmPassword"
                    label="Confirm Password"
                    placeholder="Enter your password"
                    type="password"
                    value={value}
                    onChange={handleChange}
                    minLength={MIN_LENGTH.PASSWORD}
                    maxLength={MAX_LENGTH.PASSWORD}
                    isFloatingLabel={false}
                    required
                    isPasswordField
                    error={errors.confirmPassword?.message}
                  />
                )
              }}
            />
          </div>
          <div className="col-span-2">
            <Controller
              control={control}
              name="termsAndConditions"
              render={({ field: { value } }) => (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    name="termsAndConditions"
                    checked={value}
                    onClick={() => setIsTermsModalOpen(true)}
                  />
                  <label className="bodysub-regular peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {`Yes, I agree with all `}
                    <a
                      href="#"
                      className="text-primary font-poppins-bold underline"
                      onClick={handleTermsLinkClick}>
                      {PAGE_HEADER.TERMS_AND_CONDITIONS}
                    </a>
                  </label>
                </div>
              )}
            />
          </div>
          <div className="col-span-2 pt-4">
            <SubmitButton
              disabled={!isDirty || !isValid || isLoading}
              loading={isSubmitting || isLoading}
              className={clsx({
                '!bg-disabled': !isDirty || !isValid || isLoading,
              })}>
              Create Account
            </SubmitButton>
          </div>
        </form>
      </div>
      <TermsAndConditionsModal
        open={isTermsModalOpen}
        onOpenChange={setIsTermsModalOpen}
        showCloseButton={false}
        onAccept={() => handleTermsChange(true)}
        onDecline={() => handleTermsChange(false)}
      />
      <NoPatientRecordModal
        isOpen={isNoPatientRecordModalOpen}
        onClose={() => setIsNoPatientRecordModalOpen(false)}
      />
    </>
  )
}

export default RegistrationForm
