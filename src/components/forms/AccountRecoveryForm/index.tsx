/*
 * Created Date: January 10th 2025, 2:06:53 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 3rd 2025, 3:45:56 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useMemo, useState } from 'react'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import SubmitButton from '@/components/ui/button/SubmitButton'
import DatePicker from '@/components/ui/input/DatePicker'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import NoPatientRecordModal from '@/components/ui/modal/NoPatientRecordModal'
import VerifyAccount from '@/public/images/account-recovery/1-verify_patient.svg'
import { verifyUser } from '@/services/passwordRecoveryService'
import useOtpStore from '@/state/useOtpStore'
import useUiStore from '@/state/useUiStore'
import {
  formatDateToISOString,
  getOldestBirthday,
  getToday,
} from '@/utils/datetimeHelper'
import {
  DATETIME_FORMAT,
  GENDER_OPTIONS,
  MAX_LENGTH,
  STEPPER_IMAGE_WIDTH,
} from '@/utils/fixtures'
import AccountRecoverySchema from '@/validators/accountRecoverySchema'
import { zodResolver } from '@hookform/resolvers/zod'

const AccountRecoveryForm: React.FC = (): ReactNode => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const setVerifyAccountStep: SetAccountRecoveryStepType = useUiStore(
    state => state.setAccountRecoveryStep,
  )
  const setOtpIdentifier: SetOtpIdentifierStateType = useOtpStore(
    state => state.setOtpIdentifier,
  )
  const setRecoveryOtpContactDetails: SetRecoveryOtpContactDetailsStateType =
    useOtpStore(state => state.setRecoveryOtpContactDetails)

  const [isNoPatientRecordModalOpen, setIsNoPatientRecordModalOpen] =
    useState<boolean>(false)

  const defaultValues = useMemo(
    () => ({
      firstName: '',
      middleName: '',
      lastName: '',
      suffix: '',
      gender: '',
      birthday: undefined,
    }),
    [],
  )
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<AccountFormDataType>({
    defaultValues,
    resolver: zodResolver(AccountRecoverySchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  })

  const handleFormSubmit = async (
    form: AccountFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    try {
      const { firstName, middleName, lastName, suffix, gender, birthday } = form

      // call API to deterimine if patient is verified
      const { isVerified, identifier, email, mobileNumber } = await verifyUser({
        firstName,
        middleName,
        lastName,
        suffix,
        gender,
        birthDate: birthday ? formatDateToISOString(birthday) : undefined,
      })

      if (isVerified && identifier) {
        setOtpIdentifier(identifier)
        setRecoveryOtpContactDetails({ email, mobileNumber })
        setVerifyAccountStep('generateOTP')
      } else {
        setIsNoPatientRecordModalOpen(true)
      }

      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      console.error('Verify Account Error:', error)
    }
  }

  return (
    <>
      <div className="fullscreen-form-box">
        <div className="stepper-bar">
          <Image src={VerifyAccount} alt="" width={STEPPER_IMAGE_WIDTH} />
        </div>
        <form
          className="fullscreen-form"
          onSubmit={handleSubmit(handleFormSubmit)}>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, value } }) => (
              <FormInput
                id="firstName"
                label="First Name"
                type="text"
                value={value}
                onChange={onChange}
                maxLength={MAX_LENGTH.FIRST_NAME}
                placeholder="Enter your first name"
                isFloatingLabel={false}
                error={errors.firstName?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="middleName"
            render={({ field: { onChange, value } }) => (
              <FormInput
                id="middleName"
                label="Middle Name"
                type="text"
                value={value}
                onChange={onChange}
                maxLength={MAX_LENGTH.MIDDLE_NAME}
                placeholder="Enter your middle name"
                isFloatingLabel={false}
                error={errors.middleName?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, value } }) => (
              <FormInput
                id="lastName"
                label="Last Name"
                type="text"
                value={value}
                onChange={onChange}
                maxLength={MAX_LENGTH.LAST_NAME}
                placeholder="Enter your last name"
                isFloatingLabel={false}
                error={errors.lastName?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="suffix"
            render={({ field: { onChange, value } }) => (
              <FormInput
                id="suffix"
                label="Suffix"
                type="text"
                value={value}
                onChange={onChange}
                maxLength={MAX_LENGTH.SUFFIX}
                placeholder="Enter your suffix"
                isFloatingLabel={false}
                error={errors.suffix?.message}
              />
            )}
          />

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
                error={errors.gender?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="birthday"
            render={({ field: { onChange, value } }) => (
              <DatePicker
                id="birthdate"
                label="Birthday"
                placeholder={DATETIME_FORMAT.MONTH_DAY_YEAR?.toLowerCase()}
                dateFormat={DATETIME_FORMAT.MONTH_DAY_YEAR}
                value={value}
                onChange={onChange}
                disabled={{ after: new Date() }}
                isFloatingLabel={false}
                required
                captionLayout="dropdown-buttons"
                fromMonth={getOldestBirthday()}
                toMonth={getToday()}
                error={errors.birthday?.message}
              />
            )}
          />

          <div className="col-span-2 pt-4">
            <SubmitButton
              disabled={isSubmitting || isLoading}
              loading={isSubmitting || isLoading}>
              Next
            </SubmitButton>
          </div>
        </form>
      </div>

      <NoPatientRecordModal
        isOpen={isNoPatientRecordModalOpen}
        onClose={() => setIsNoPatientRecordModalOpen(false)}
      />
    </>
  )
}

export default AccountRecoveryForm
