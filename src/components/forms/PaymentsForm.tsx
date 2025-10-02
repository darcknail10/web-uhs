/*
 * Created Date: January 27th 2025, 5:04:39 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: April 10th 2025, 8:08:39 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC, useMemo } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { Control, Controller, useForm } from 'react-hook-form'
import SubmitButton from '@/components/ui/button/SubmitButton'
import AmountInput from '@/components/ui/input/AmountInput'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import { PhoneInput } from '@/components/ui/input/PhoneInput'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import { getUserProfile } from '@/services/userProfileService'
import useAccountPayment from '@/state/useAccountPayment'
import useAuthStore from '@/state/useAuthStore'
import {
  MAX_LENGTH,
  MODE_OF_PAYMENT,
  MODE_OF_PAYMENT_OPTIONS_CLUSTER,
  PAGE_URL,
} from '@/utils/fixtures'
import { removeTrailingCountryCodeOnMobile } from '@/utils/stringHelper'
import { AccountPaymentSchema } from '@/validators/accountProfileSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const renderFormInput = (
  control: Control<AccountPaymentStoreStateType>,
  name: nameType,
  label: string,
  type: string,
  placeholder: string,
  error: string | undefined,
  additionalProps = {},
  colSpan = 'col-span-1',
) => {
  if (name === 'contactNo') {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => {
          const stripMobileNumber = {
            number: removeTrailingCountryCodeOnMobile(value.number),
            countryCode: value.countryCode,
          }

          return (
            <PhoneInput
              id="contactNo"
              label="Contact No"
              value={stripMobileNumber}
              onChange={onChange}
              maxLength={MAX_LENGTH.MOBILE_NUMBER}
              required
              error={error}
            />
          )
        }}
      />
    )
  } else if (name === 'amount') {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value, onBlur } }) => (
          <AmountInput
            id={name}
            label={label}
            placeholder={`Enter ${placeholder}`}
            value={value || undefined}
            hasNumericExpression={false}
            onChange={onChange}
            onBlur={onBlur}
            isFloatingLabel={false}
            {...additionalProps}
            error={error}
          />
        )}
      />
    )
  } else if (name === 'modeOfPayment') {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <FormSelect
            id="modeOfPayment"
            label="Mode of Payment"
            options={MODE_OF_PAYMENT_OPTIONS_CLUSTER}
            value={value}
            onChange={onChange}
            isFloatingLabel={false}
            placeholder="Select Mode of Payment"
            required
            error={error}
          />
        )}
      />
    )
  }

  return (
    <div className={colSpan}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value, onBlur } }) => (
          <FormInput
            id={name}
            label={label}
            type={type}
            placeholder={`Enter ${placeholder}`}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            isFloatingLabel={false}
            {...additionalProps}
            error={error}
          />
        )}
      />
    </div>
  )
}

const PaymentsForm: FC<PaymentsFormProps> = ({ accountNo, site }) => {
  const user = useAuthStore(state => state.user)
  const hasHydrated = useAuthStore(state => state.hasHydrated)
  const {
    setPatientNo,
    setPatientName,
    setAccountNo,
    setReceivedFrom,
    setDescription,
    setOfficialReceiptTo,
    setContactNo,
    setAmount,
    setModePayment,
    setSite,
  } = useAccountPayment(state => state)
  const router: NextRouter = useRouter()

  const formFields: FormFieldsType[] = [
    {
      id: 'patientNo',
      label: 'Patient No.',
      isDisabled: true,
      isRequired: true,
    },
    {
      id: 'accountNo',
      label: 'Account No.',
      isDisabled: true,
      isRequired: true,
    },
    {
      id: 'receivedFrom',
      label: 'Received From',
      isDisabled: false,
      isRequired: true,
      maxLength: 100,
    },
    {
      id: 'description',
      label: 'Description',
      isDisabled: false,
      isRequired: true,
    },
    {
      id: 'officialReceiptTo',
      label: 'Official Receipt Name To',
      isDisabled: false,
      isRequired: true,
      maxLength: 100,
    },
    {
      id: 'contactNo',
      label: 'Contact No.',
      isDisabled: false,
      isRequired: true,
    },
    {
      id: 'amount',
      label: 'Amount',
      isDisabled: false,
      isRequired: true,
      maxLength: 11,
    },
    {
      id: 'modeOfPayment',
      label: 'Mode of Payment',
      isDisabled: false,
      isRequired: true,
    },
  ]
  const defaultValues: AccountPaymentFormType = useMemo(
    () => ({
      patientNo: user?.patientId ?? '',
      accountNo,
      receivedFrom: user?.patientName ?? '',
      description: 'PAYMENT - HOSPITAL BILL',
      officialReceiptTo: user?.patientName ?? '',
      contactNo: {
        countryCode: PH_COUNTRY_CODE,
        number: user?.mobileNumber
          ? removeTrailingCountryCodeOnMobile(user?.mobileNumber)
          : '',
      },
      amount: null,
      modeOfPayment: MODE_OF_PAYMENT.ALL,
    }),
    [accountNo, user],
  )

  const {
    control,
    handleSubmit,
    formState: { isDirty, errors, isValid },
  } = useForm<AccountPaymentStoreStateType>({
    defaultValues,
    resolver: zodResolver(AccountPaymentSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  })

  const handleFormSubmit = async (
    form: AccountPaymentFormType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()
    const userDetails: UserProfileResponseType = await getUserProfile({
      userID: form.patientNo,
    })

    setPatientNo(form.patientNo)
    setPatientName(
      userDetails
        ? `${userDetails.last_Name}, ${userDetails.first_Name} ${userDetails.suffix || ''} ${userDetails.middle_Name}`
        : '',
    )
    setAccountNo(form.accountNo)
    setDescription(form.description)
    setAmount(form?.amount)
    setModePayment(form.modeOfPayment)
    setContactNo(form.contactNo)
    setOfficialReceiptTo(form.officialReceiptTo)
    setReceivedFrom(form.receivedFrom)
    setSite(site)

    router.push(PAGE_URL.E_SOA_DETAILS)
  }

  if (!hasHydrated) return null

  return (
    <form
      autoComplete="off"
      className="grid grid-cols-1 gap-3 w-full mt-1 p-5"
      onSubmit={handleSubmit(handleFormSubmit)}>
      {formFields.map(formItem => {
        const errorMessage =
          formItem.id === 'contactNo'
            ? (errors[formItem.id]?.message ??
              errors[formItem.id]?.number?.message)
            : errors[formItem.id]?.message

        return renderFormInput(
          control,
          formItem.id,
          formItem.label,
          'text',
          formItem.label,
          errorMessage,
          {
            required: formItem.isRequired,
            disabled: formItem.isDisabled,
            maxLength: formItem.maxLength,
          },
        )
      })}
      <SubmitButton
        disabled={!isDirty || !isValid}
        className={clsx(
          'font-poppins-bold w-[311px] h-9 normal-case rounded-lg mt-4 justify-self-center',
          { '!bg-disabled': !isDirty || !isValid },
        )}>
        Next
      </SubmitButton>
    </form>
  )
}

export default PaymentsForm
