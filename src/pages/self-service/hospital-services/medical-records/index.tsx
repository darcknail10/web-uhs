/*
 * Created Date: May 6th 2025, 3:49:36 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 30th 2025, 10:18:06 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import router from 'next/router'
import { Trash2 } from 'lucide-react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import ContentContainer from '@/components/layouts/ContentContainer'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormSelect from '@/components/ui/input/FormSelect'
import FormSelectMultiple from '@/components/ui/input/FormSelectMultiple'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import RequestProcessingModal from '@/components/ui/modal/RequestProcessingModal'
import CircleCloseIcon from '@/public/icons/circle-close-red.svg'
import CircleSiteIcon from '@/public/icons/self-service/circle-site.svg'
import MedicalRecordsIcon from '@/public/icons/self-service/medical-record.svg'
import CircleAccountNumberIcon from '@/public/images/medical-records/medical-profile-icon.svg'
import {
  createMedicalRecordsRequest,
  getAllHistoricalAccountNumbers,
  getAllMedicalRecordsType,
} from '@/services/recordsService'
import { getSites } from '@/services/siteService'
import { BRANCH, BRANCH_LIST_ID, PAGE_URL } from '@/utils/fixtures'
import { BRANCH_CODES } from '@/utils/fixtures'
import { Label } from '@radix-ui/react-dropdown-menu'

type OptionalOption<T = Record<string, unknown>> = Option<T> | undefined

interface ISelectInputLayoutProps {
  icon: ReactNode
  children: ReactNode
}

const SelectInputLayout: React.FC<ISelectInputLayoutProps> = ({
  icon,
  children,
}: ISelectInputLayoutProps): ReactNode => (
  <div className="flex flex-row items-start gap-4 p-4">
    <div>{icon}</div>
    {children}
  </div>
)

const MedicalRecords: React.FC = (): ReactNode => {
  const [sites, setSites] = useState<Option[]>([])
  const [accountNumberOptions, setAccountNumberOptions] = useState<Option[]>([])
  const [medicalRecordsOptions, setMedicalRecordsOptions] = useState<Option[]>(
    [],
  )
  const [, setSelectedAccountNumber] = useState<string>('')
  const [pendingSite, setPendingSite] = useState<string | null>(null)
  const [medicalRequestToRemove, setMedicalRequestToRemove] =
    useState<number>(0)
  const [medicalRecordsToRemove, setMedicalRecordsToRemove] = useState<{
    index: number
    value: string
  } | null>(null)
  const [isChangeSiteModalOpen, setIsChangeSiteModalOpen] =
    useState<boolean>(false)
  const [isRemoveMedicalRecordModalOpen, setIsRemoveMedicalRecordModalOpen] =
    useState<boolean>(false)
  const [isRemoveMedicalRequestModalOpen, setIsRemoveMedicalRequestModalOpen] =
    useState<boolean>(false)
  const [isRequestProcessingModalOpen, setIsRequestProcessingModalOpen] =
    useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isLoadingSite, setIsLoadingSite] = useState<boolean>(false)
  const [isLoadingAccountNumbers, setIsLoadingAccountNumbers] =
    useState<boolean>(false)
  const [serviceRequestId, setIsServiceRequestId] = useState<number>(0)
  const {
    control,
    watch,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<MedicalRecordsFormDataType>({
    defaultValues: {
      requests: [
        {
          accountNumber: '',
          medicalRecords: [],
        },
      ],
    },
    mode: 'onChange',
  })
  const [selectedSite, setSelectedSite] = useState<string | ''>(watch('site'))

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'requests',
  })

  const fetchSite = async () => {
    setIsLoadingSite(true)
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
    setIsLoadingSite(false)
  }

  const fetchAccountNumbers = async () => {
    setIsLoadingAccountNumbers(true)

    try {
      const site: OptionalOption = sites.find(s => s.value === selectedSite)
      const siteName: string = site?.label ?? ''
      const siteCode: string =
        BRANCH_CODES[siteName?.toUpperCase() as keyof typeof BRANCH_CODES]

      if (!site) return

      const accountNumbers: GetAccountNumbersDataResponseType[] =
        await getAllHistoricalAccountNumbers(siteCode)

      if (accountNumbers.length > 0) {
        setAccountNumberOptions(
          accountNumbers.map((account: GetAccountNumbersDataResponseType) => ({
            label: account.accountNo,
            value: account.accountNo,
          })),
        )
      } else {
        setAccountNumberOptions([])
      }
    } catch (error) {
      console.error('Failed to fetch account numbers:', error)
      setAccountNumberOptions([]) // Optional fallback
    } finally {
      setIsLoadingAccountNumbers(false)
    }
  }

  const fetchMedicalRecordsType = async () => {
    const data: MedicalRecordsType[] = await getAllMedicalRecordsType()
    const options: Option[] = data.map(record => ({
      label: record.name,
      value: record.id.toString(),
    }))
    setMedicalRecordsOptions(options)
  }

  useEffect(() => {
    const fetchData = async () => {
      fetchSite()
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (!selectedSite) return
    fetchAccountNumbers()
  }, [selectedSite])

  useEffect(() => {
    fetchMedicalRecordsType()
  }, [])

  const handleRemoveRecord = (index: number, valueToRemove: string) => {
    const currentRequests = watch('requests')
    const updatedMedicalRecords: string[] = currentRequests[
      index
    ].medicalRecords.filter((val: string) => val !== valueToRemove)

    setValue(`requests.${index}.medicalRecords`, updatedMedicalRecords, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  const clearRequests = () => {
    setValue('requests', [{ accountNumber: '', medicalRecords: [] }], {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  const onRequestProcessingModalClose = () => {
    setIsRequestProcessingModalOpen(false)
    router.push(`${PAGE_URL.TRANSACTIONS}/medical-records/${serviceRequestId}`)
  }

  const onSubmit = async (form: MedicalRecordsFormDataType) => {
    setIsLoading(true)
    const siteId: number = Number(form.site)
    const payload: CreateMedicalRecordsRequestType = {
      orderdetailslists: form.requests.flatMap(req =>
        (req.medicalRecords ?? []).map((record: string | number) => ({
          siteId,
          accountNo: req.accountNumber,
          medicalRecordType: Number(record),
        })),
      ),
    }

    const { serviceRequestId, isSuccess } =
      await createMedicalRecordsRequest(payload)

    if (isSuccess) {
      setIsServiceRequestId(serviceRequestId)
      setIsLoading(false)
      setIsRequestProcessingModalOpen(true)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <ContentContainer
          title="Medical Records Request"
          hasTitleButton={false}
          className="max-w-[560px]"
          contentClassName="px-6 pt-4 pb-9 gap-3">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 p-4">
              <h6 className="h6-regular text-grey-500">
                Access your medical records securely and conveniently online.
              </h6>

              <SelectInputLayout
                icon={
                  <Image src={CircleSiteIcon} alt="" width={30} height={30} />
                }>
                <div className="w-full">
                  <Controller
                    control={control}
                    name="site"
                    render={({ field: { onChange, value } }) => {
                      const handleChange = (newSiteId: string) => {
                        const currentRequests = watch('requests')
                        const hasAnySelectedData: boolean =
                          currentRequests.some(
                            req =>
                              req.accountNumber ||
                              (req.medicalRecords &&
                                req.medicalRecords.length > 0),
                          )

                        if (newSiteId !== value && hasAnySelectedData) {
                          setPendingSite(newSiteId)
                          setIsChangeSiteModalOpen(true)
                        } else {
                          setSelectedSite(newSiteId)
                          onChange(newSiteId)
                        }
                      }

                      return (
                        <FormSelect
                          id="site"
                          label="Site"
                          placeholder="Select"
                          options={sites}
                          value={selectedSite}
                          onChange={handleChange}
                          loading={isLoadingSite}
                          isFloatingLabel={false}
                          required
                        />
                      )
                    }}
                  />
                </div>
              </SelectInputLayout>

              {fields.map((field, index) => (
                <div className="flex flex-col" key={field.id}>
                  {fields.length > 1 && (
                    <div className="flex flex-col items-end">
                      <Image
                        src={CircleCloseIcon}
                        alt=""
                        width={25}
                        height={25}
                        onClick={() => {
                          setMedicalRequestToRemove(index)
                          setIsRemoveMedicalRequestModalOpen(true)
                        }}
                      />
                    </div>
                  )}
                  <SelectInputLayout
                    icon={
                      <Image
                        src={CircleAccountNumberIcon}
                        alt=""
                        width={30}
                        height={30}
                      />
                    }>
                    <div className="w-full">
                      <Controller
                        control={control}
                        name={`requests.${index}.accountNumber`}
                        render={({ field }) => {
                          const handleChange = (newValue: string) => {
                            const newAccountNumber: string = newValue
                              ?.trim()
                              ?.replaceAll(' ', '')
                            field.onChange(newAccountNumber)
                            setSelectedAccountNumber(newAccountNumber)
                          }

                          const selectedAccountNumbers = watch('requests')
                            ?.filter((_, i) => i !== index)
                            ?.map(req => req.accountNumber)
                            .filter(Boolean)

                          const availableOptions = accountNumberOptions.filter(
                            option =>
                              !selectedAccountNumbers.includes(option.value) ||
                              option.value === field.value,
                          )

                          return (
                            <>
                              <Label className="form-label bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
                                <p>
                                  <span>Account Number</span>
                                  <span className="text-red-500 pl-0.5">*</span>
                                </p>
                              </Label>
                              {!isLoadingAccountNumbers &&
                                selectedSite &&
                                accountNumberOptions.length === 0 && (
                                  <p className="caption-regular text-red-500">
                                    No account number available for this request
                                  </p>
                                )}
                              <FormSelect
                                id="accountNumber"
                                label=""
                                placeholder="Select"
                                isDisabled={
                                  !selectedSite ||
                                  accountNumberOptions.length <= 0
                                }
                                loading={isLoadingAccountNumbers}
                                options={availableOptions}
                                value={field.value}
                                onChange={handleChange}
                                isFloatingLabel={false}
                                required
                              />
                            </>
                          )
                        }}
                      />
                    </div>
                  </SelectInputLayout>
                  <SelectInputLayout
                    icon={
                      <Image
                        src={MedicalRecordsIcon}
                        alt=""
                        width={30}
                        height={30}
                      />
                    }>
                    <div className="w-full truncate overflow-hidden">
                      <Label className="bodysub-bold text-textPrimary">
                        Medical Records
                      </Label>
                      <Controller
                        control={control}
                        name={`requests.${index}.medicalRecords`}
                        render={({ field }) => {
                          const selectedLabels = medicalRecordsOptions
                            .filter(option =>
                              field.value?.includes(option.value),
                            )
                            .map(option => ({
                              label: option.label,
                              value: option.value,
                            }))

                          return (
                            <>
                              <FormSelectMultiple
                                id="medicalRecords"
                                placeholder="Select"
                                disabled={
                                  !selectedSite ||
                                  accountNumberOptions.length <= 0
                                }
                                value={field.value ?? []}
                                options={medicalRecordsOptions}
                                onChange={field.onChange}
                              />
                              {selectedLabels.length > 0 && (
                                <div className="mt-3 space-y-2">
                                  {selectedLabels.map(({ label, value }) => (
                                    <div
                                      key={value}
                                      className="flex items-center justify-between h6-bold">
                                      <span className="text-sm">{label}</span>
                                      <Trash2
                                        size={16}
                                        className="text-error cursor-pointer"
                                        onClick={() => {
                                          setMedicalRecordsToRemove({
                                            index,
                                            value,
                                          })
                                          setIsRemoveMedicalRecordModalOpen(
                                            true,
                                          )
                                        }}
                                      />
                                    </div>
                                  ))}
                                </div>
                              )}
                            </>
                          )
                        }}
                      />
                    </div>
                  </SelectInputLayout>
                </div>
              ))}
              <div className="flex flex-col mt-4 gap-5">
                <SubmitButton
                  variant="outline"
                  size="full"
                  className="rounded-lg"
                  type="button"
                  disabled={
                    fields.length >= 10 ||
                    !watch('requests')?.[0]?.accountNumber || // Check if the first field has no acct number
                    !watch('requests')?.[fields.length - 1]?.accountNumber || // Check if the previous field has no acct number
                    watch('requests')
                      ?.filter(Boolean)
                      .map(req => req.accountNumber)
                      .filter(Boolean).length >= accountNumberOptions.length // All acct numbers are selected
                  }
                  onClick={() =>
                    append({ accountNumber: '', medicalRecords: [] })
                  }>
                  Add another Request
                </SubmitButton>
                <SubmitButton
                  type="submit"
                  disabled={
                    !isValid || // Form is invalid
                    isLoading ||
                    !watch('requests')?.length || // If requests array is empty
                    watch('requests')?.some(
                      req => !req.accountNumber || !req.medicalRecords?.length,
                    ) // If any request is missing account number or medical records
                  }
                  loading={isLoading}>
                  Submit Request
                </SubmitButton>
              </div>
            </div>
          </div>
        </ContentContainer>
      </form>
      <ConfirmationModal
        width={560}
        confirmMessage={
          <>
            <p>
              You have added medical records from a different site. If you wish
              to continue, the added medical records will be cleared from your
              request.
            </p>
            <br />
            <p>Do you wish to continue?</p>
          </>
        }
        open={isChangeSiteModalOpen}
        onOpenChange={setIsChangeSiteModalOpen}
        onYes={() => {
          if (pendingSite) {
            clearRequests()
            setSelectedSite(pendingSite)
            setValue('site', pendingSite, {
              shouldValidate: true,
              shouldDirty: true,
            })
            setPendingSite(null)
          }
          setIsChangeSiteModalOpen(false)
        }}
        onNo={() => {
          setPendingSite(null)
          setIsChangeSiteModalOpen(false)
        }}
      />
      <ConfirmationModal
        confirmMessage="Are you sure you want to delete this request?"
        open={isRemoveMedicalRequestModalOpen}
        onOpenChange={setIsRemoveMedicalRequestModalOpen}
        onYes={() => {
          remove(medicalRequestToRemove)
          setMedicalRequestToRemove(0)
          setIsRemoveMedicalRequestModalOpen(false)
        }}
        onNo={() => {
          setIsRemoveMedicalRequestModalOpen(false)
        }}
      />
      <ConfirmationModal
        confirmMessage="Are you sure you want to delete this medical record?"
        open={isRemoveMedicalRecordModalOpen}
        onOpenChange={setIsRemoveMedicalRecordModalOpen}
        onYes={() => {
          if (medicalRecordsToRemove) {
            handleRemoveRecord(
              medicalRecordsToRemove.index,
              medicalRecordsToRemove.value,
            )
          }
          setIsRemoveMedicalRecordModalOpen(false)
          setMedicalRecordsToRemove(null)
        }}
        onNo={() => {
          setIsRemoveMedicalRecordModalOpen(false)
          setMedicalRecordsToRemove(null)
        }}
      />
      <RequestProcessingModal
        isOpen={isRequestProcessingModalOpen}
        onClose={onRequestProcessingModalClose}
      />
    </>
  )
}

export default MedicalRecords
