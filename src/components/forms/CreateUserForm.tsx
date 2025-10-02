/*
 * Created Date: February 10th 2025, 10:27:27 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 11th 2025, 5:35:51 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import { Controller, useForm } from 'react-hook-form'
import Show from '@/components/ui/show'
import { useToast } from '@/context/ToastProvider'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import {
  getAdminRoles,
  getDepartmentSelection,
  registerNewUser,
} from '@/services/userAdminService'
import {
  formatDateTime,
  getOldestBirthday,
  getToday,
} from '@/utils/datetimeHelper'
import {
  ADMIN_PAGE_URL,
  DATETIME_FORMAT,
  GENDER_OPTIONS,
  MAX_LENGTH,
  MIN_LENGTH,
} from '@/utils/fixtures'
import CreateUserSchema from '@/validators/createUserSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import DatePicker from '../ui/input/DatePicker'
import FormInput from '../ui/input/FormInput'
import FormSelect from '../ui/input/FormSelect'
import { PhoneInput } from '../ui/input/PhoneInput'
import SkeletonForm from '../ui/loader/SkeletonForm'
import NoHisRecordModal from '../ui/modal/NoHisRecordModal'
import PasswordValidation from '../ui/validation/PasswordValidation'

interface ICreateUserFormProps {
  userDetails?: AdminUserDetailType
}

const CreateUserForm: FC<ICreateUserFormProps> = ({
  userDetails,
}): React.ReactNode => {
  const { showToast } = useToast()
  const router: NextRouter = useRouter()
  const [user, setUser] = useState<AdminUserDetailType>(
    {} as AdminUserDetailType,
  )
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isUpdatingRecord, setIsUpdatingRecord] = useState<boolean>(false)
  const [adminRoles, setAdminRoles] = useState<SelectionDataType[]>()
  const [departments, setDepartments] = useState<SelectionDataType[]>()
  const [isNoHisRecordModalOpen, setIsNoHisRecordModalOpen] =
    useState<boolean>(false)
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
      role: '',
      department: '',
    }),
    [],
  )

  const {
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting, errors, isSubmitted, isValid },
    trigger,
    clearErrors,
    reset,
    setValue,
  } = useForm<CreateUserDataType>({
    defaultValues,
    resolver: zodResolver(CreateUserSchema),
    reValidateMode: 'onChange',
    mode: 'onChange',
  })

  useEffect(() => {
    const loadSelectOptions = async () => {
      setIsLoading(true)

      const roles = await getAdminRoles()
      setAdminRoles(roles)

      const departments = await getDepartmentSelection()
      setDepartments(departments)

      setIsLoading(false)
    }

    loadSelectOptions()
  }, [])

  useEffect(() => {
    setIsUpdatingRecord(!isEmpty(userDetails))

    if (!isEmpty(userDetails)) {
      setUser(userDetails)

      setValue('firstName', userDetails.firstName, { shouldValidate: true })
      setValue('middleName', userDetails.middleName, { shouldValidate: true })
      setValue('lastName', userDetails.lastName, { shouldValidate: true })
      setValue('emailAddress', userDetails.emailAddress, {
        shouldValidate: true,
      })
      setValue(
        'mobileNumber',
        {
          countryCode: PH_COUNTRY_CODE,
          number: userDetails.mobileNo,
        },
        { shouldValidate: true },
      )
      setValue('username', userDetails.userName, { shouldValidate: true })
      setValue('role', userDetails.roleId, { shouldValidate: true })
      setValue('department', userDetails.departmentId.toString(), {
        shouldValidate: true,
      })
    }
  }, [userDetails])

  const hasError = Boolean(Object.keys(errors).length)

  const handleFormSubmit = async (
    form: CreateUserDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()

    const registerNewUserParams = {
      roleId: form?.role,
      department: form?.department,
      username: form?.username,
      password: form?.password,
      firstName: form?.firstName,
      middleName: form?.middleName,
      lastName: form?.lastName,
      gender: form?.gender,
      birthDate: formatDateTime(
        new Date(form?.birthday || ''),
        DATETIME_FORMAT.ISO,
      ),
      mobileNumber: `${form?.mobileNumber?.countryCode}${form?.mobileNumber?.number}`,
      emailAddress: form?.emailAddress,
      suffix: form?.suffix,
    }

    // TODO: add condition here to check if transaction is for creation or for updating once update user is undeferred
    const { isSuccess, hasData, data, errorMessage } = await registerNewUser(
      registerNewUserParams,
    )

    if (isSuccess && hasData) {
      showToast(
        `User Successfuly ${user ? 'Updated.' : 'Created.'}`,
        '',
        'check',
        'success',
        'none',
        'bottom-left',
      )
      reset()

      router.replace(ADMIN_PAGE_URL.USERS)

      return
    } else if (!isSuccess && !hasData && data === null) {
      setIsNoHisRecordModalOpen(true)
    } else {
      showToast(errorMessage, '', 'warning', 'error', 'refresh', 'bottom-left')
    }
  }

  const renderFormInput = (
    name: keyof Omit<CreateUserDataType, 'birthday' | 'mobileNumber'>,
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

  return (
    <>
      {isLoading ? (
        <SkeletonForm rows={Object.keys(defaultValues).length} columns={2} />
      ) : (
        <div className="flex flex-col w-full p-0 bg-card rounded-lg justify-start items-start gap-6">
          <div className="px-10 pt-5">
            <div className="h3-bold">
              {isUpdatingRecord ? 'Update User' : 'Create a User'}
            </div>
            <div className="h6-regular mb-5">
              Select a role on what user you want to{' '}
              {isUpdatingRecord ? 'update' : 'create'}
            </div>
            <div className="w-7/12">
              <Show isVisible={!!adminRoles?.length}>
                <Controller
                  control={control}
                  name="role"
                  render={({ field: { onChange, value } }) => (
                    <FormSelect
                      id="role"
                      label="Role"
                      options={adminRoles || []}
                      value={value}
                      onChange={onChange}
                      placeholder="Select Role"
                      isFloatingLabel={false}
                      required
                      error={errors.role?.message}
                    />
                  )}
                />
              </Show>
            </div>
          </div>
          <form
            className="grid grid-cols-2 gap-3 w-full border-t border-gray-300 py-8 px-10"
            onSubmit={handleSubmit(handleFormSubmit)}>
            {renderFormInput(
              'firstName',
              'First Name',
              'text',
              'First name',
              { maxLength: MAX_LENGTH.FIRST_NAME, required: true },
              'col-span-1',
            )}
            {renderFormInput(
              'middleName',
              'Middle Name',
              'text',
              'Middle name',
              { maxLength: MAX_LENGTH.MIDDLE_NAME, required: true },
              'col-span-1',
            )}
            {renderFormInput(
              'lastName',
              'Last Name',
              'text',
              'Last name',
              { maxLength: MAX_LENGTH.LAST_NAME, required: true },
              'col-span-1',
            )}
            {renderFormInput(
              'suffix',
              'Suffix',
              'text',
              'Suffix',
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
                      placeholder="Email address"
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
                        placeholder="Enter username"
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
            <div className="w-full col-span-2">
              <Show isVisible={!!departments?.length}>
                <Controller
                  control={control}
                  name="department"
                  render={({ field: { onChange, value } }) => (
                    <FormInput
                      id="department"
                      label="Department"
                      placeholder="Enter department"
                      value={value}
                      onChange={onChange}
                      maxLength={MAX_LENGTH.DEPARTMENT}
                      isFloatingLabel={false}
                      required
                      error={errors.department?.message}
                    />
                  )}
                />
              </Show>
            </div>
            <div className="col-span-2 pt-4">
              <SubmitButton
                disabled={hasError || !isValid || isLoading}
                loading={isSubmitting || isLoading}
                className={clsx({
                  '!bg-disabled': hasError || !isValid || isLoading,
                })}>
                Create Account
              </SubmitButton>
            </div>
          </form>
        </div>
      )}
      <NoHisRecordModal
        isOpen={isNoHisRecordModalOpen}
        onClose={() => setIsNoHisRecordModalOpen(false)}
      />
    </>
  )
}

export default CreateUserForm
