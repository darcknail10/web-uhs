import { FC, useCallback, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import FileUpload from '@/components/layouts/forms/FileUploadLayout'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { useToast } from '@/context/ToastProvider'
import CalendarIcon from '@/public/icons/self-service/circle-calendar.svg'
import LocationMapPin from '@/public/images/self-services/pickup-location-icon.png'
import { submitDiagnosticCheckout } from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ALLOWED_FILE_FORMAT,
  APPOINTMENT_CATEGORY,
  BRANCH_LIST_CODES,
  DATETIME_FORMAT,
  PAGE_URL,
  PROCEDURE_TYPE,
  siteMappingFull,
} from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

interface IRenderAppointmentDetails {
  type?: string
  checkupDate?: string
  doctorName?: string
}
interface IClinicLocationProp {
  location: string
}
interface IRenderWalkInOrders {
  orders: DxOrderType[]
}
interface IRenderOrderSummary {
  amount: number
}
interface IRenderAppointmentOrders {
  orders: GroupedByDepartment
}
const RenderAppointmentDetails = ({
  type,
  checkupDate,
  doctorName,
}: IRenderAppointmentDetails) => {
  return (
    <div className="flex flex-col gap-2">
      <p className="h5-bold text-textPrimary">
        {type === PROCEDURE_TYPE.WALKIN ? 'Walk-In' : 'With Appointment'}
      </p>
      <div className="flex flex-col">
        <p className="h6-bold text-textPrimary">Appointment Details</p>
        <div className="flex flex-row items-center gap-3">
          {checkupDate ? (
            <>
              <Image
                src={CalendarIcon}
                alt="calendar-icon"
                width={40}
                height={40}
              />
              <div>
                <p className="body-regular text-textPrimary">Check-Up Date</p>
                <p className="body-regular font-bold text-textPrimary">
                  {checkupDate}
                </p>
                <p className="body-regular text-textPrimary">{doctorName}</p>
              </div>
            </>
          ) : (
            <p className="body-regular text-textPrimary">{doctorName}</p>
          )}
        </div>
      </div>
    </div>
  )
}
const RenderClinicLocation: FC<IClinicLocationProp> = ({ location }) => {
  return (
    <div className="flex flex-row items-center gap-3">
      <Image
        src={LocationMapPin}
        alt="Clinic location icon"
        width={48}
        height={48}
        className="rounded-lg"
      />
      <div>
        <p className="body-regular text-textPrimary">Clinic Location</p>
        <p className="body-regular font-bold text-textPrimary">{location}</p>
      </div>
    </div>
  )
}
const RenderWalkInOrders: FC<IRenderWalkInOrders> = ({ orders }) => {
  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) =>
      a.description.localeCompare(b.description),
    )
  }, [orders])

  const displayInitOrders = useMemo(
    () => sortedOrders.slice(0, 3),
    [sortedOrders],
  )
  const remainingOrders = useMemo(() => sortedOrders.slice(3), [sortedOrders])
  return (
    <div className="flex flex-col">
      <Accordion type="multiple" className="w-full">
        <AccordionItem
          key={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
          value={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
          className="flex flex-col gap-3 pb-3">
          <AccordionTrigger className="p-0 hover:no-underline normal-case font-poppins-bold text-base">
            <p className="h6-bold text-textPrimary">
              {APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
            </p>
          </AccordionTrigger>
          {displayInitOrders.map(items => (
            <div
              key={items.productCode}
              className="flex flex-row items-center gap-3 h-auto w-full">
              <p className="h6 font-semibold text-sm text-textPrimary">
                {items.description}
              </p>
              <p className="h6-regular ml-auto">{formatAmount(items.price)}</p>
            </div>
          ))}
          <AccordionContent>
            {remainingOrders.map(items => (
              <div
                key={items.productCode}
                className="flex flex-row items-center gap-3 h-auto w-full">
                <p className="h6 font-semibold text-textPrimary mb-3">
                  {items.description}
                </p>
                <p className="h6-regular ml-auto">
                  {formatAmount(items.price)}
                </p>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
const RenderAppointmentOrders: FC<IRenderAppointmentOrders> = ({ orders }) => {
  const allOrders = useMemo(() => {
    return Object.entries(orders).flatMap(([, groupOrders]) => {
      return groupOrders.orders
        .sort((a, b) => a.description.localeCompare(b.description))
        .map(order => ({
          ...order,
          departmentName: groupOrders.departmentName,
        }))
    })
  }, [orders])

  const displayInitOrders = useMemo(() => allOrders.slice(0, 3), [allOrders])
  const remainingOrders = useMemo(() => allOrders.slice(3), [allOrders])

  return (
    <Accordion type="multiple" className="w-full">
      <AccordionItem
        key={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
        value={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
        className="flex flex-col gap-3 pb-3">
        <AccordionTrigger className="p-0 hover:no-underline normal-case font-poppins-bold text-base">
          <p className="h6-bold text-textPrimary">
            {APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
          </p>
        </AccordionTrigger>
        {displayInitOrders.map(order => (
          <div key={order.productCode} className="flex flex-col gap-1">
            <div className="flex gap-3">
              <div>
                <p className="h6 font-semibold text-sm text-textPrimary">
                  {order.description}
                </p>
                <p className="h6 text-textPrimary">
                  {order.appointmentDate &&
                    `${formatDateTime(
                      new Date(order.appointmentDate),
                      DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                    )} (${order.appointmentTimeSlot?.replace(/^\d+-/, '')})`}
                </p>
              </div>
              <p className="h6-regular ml-auto mt-auto">
                {formatAmount(order.price)}
              </p>
            </div>
          </div>
        ))}

        {/* Show remaining only when expanded */}
        <AccordionContent>
          {remainingOrders.map(order => (
            <div key={order.productCode} className="flex flex-col gap-1">
              <div className="flex gap-3">
                <div>
                  <p className="h6 font-semibold text-sm text-textPrimary">
                    {order.description}
                  </p>
                  <p className="h6 text-textPrimary">
                    {order.appointmentDate &&
                      `${formatDateTime(
                        new Date(order.appointmentDate),
                        DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                      )} (${order.appointmentTimeSlot?.replace(/^\d+-/, '')})`}
                  </p>
                </div>
                <p className="h6-regular ml-auto mt-auto">
                  {formatAmount(order.price)}
                </p>
              </div>
            </div>
          ))}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
const RenderOrderSummary: FC<IRenderOrderSummary> = ({ amount }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row justify-between items-start">
        <div className="flex flex-row items-center gap-1">
          <p className="h6-semibold text-textPrimary">
            Order summary
            <span className="caption-regular text-gray-500">
              &#40;incl. VAT&#41;
            </span>
          </p>
        </div>
        <p className="h5-semibold text-textPrimary">{formatAmount(amount)}</p>
      </div>
    </div>
  )
}
const DxBagCheckoutPage = () => {
  const { walkInOrders, appointmentOrders, location, resetDxBag } =
    useDxBagStore()
  const router = useRouter()
  const { showToast } = useToast()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const {
    appointmentDate,
    appointmentTimeSlot,
    walkInDrName,
    requestingDrName,
  } = useDxBagStore()
  const { dynamicSearchParams } = useDiagnosticStore()
  const [walkInPrescriptionFiles, setWalkInPrescriptionFiles] = useState<
    FileUploadType[]
  >([])
  const [withApptPrescriptionFiles, setWithApptPrescriptionFiles] = useState<
    FileUploadType[]
  >([])
  const walkInOrderCheckout = useCallback(() => {
    return walkInOrders.filter(a => a.isSelected)
  }, [walkInOrders])

  const withApptOrderCheckout = useCallback(() => {
    return appointmentOrders.filter(a => a.isSelected)
  }, [appointmentOrders])

  const walkInTotalAmount = useMemo(() => {
    return walkInOrderCheckout().reduce(
      (sum, item) => sum + (item.price ?? 0),
      0,
    )
  }, [walkInOrderCheckout])

  const withApptTotalAmount = useMemo(() => {
    return withApptOrderCheckout().reduce(
      (sum, item) => sum + (item.price ?? 0),
      0,
    )
  }, [withApptOrderCheckout])

  const handleWalkInFileSelected = (files: FileUploadType[]) => {
    setWalkInPrescriptionFiles(files)
  }
  const handleWithAppointmentFileSelected = (files: FileUploadType[]) => {
    setWithApptPrescriptionFiles(files)
  }

  const handleSubmitRequest = async () => {
    setIsLoading(true)
    const payload: SubmitDiagnosticV2CheckoutParamsType = {
      site: BRANCH_LIST_CODES[dynamicSearchParams?.siteId as number],
      walkInProductCodes: walkInOrderCheckout().map(item => item.productCode),
      withAppointmentProducts: withApptOrderCheckout().map(
        item => item.productCode,
      ),
      walkInPrescriptionFiles: walkInPrescriptionFiles,
      withAppointmentPrescriptionFiles: withApptPrescriptionFiles,
    }

    try {
      const { success, message, requestId } =
        await submitDiagnosticCheckout(payload)

      if (success && requestId) {
        resetDxBag() // Reset stored diagnostic bag
        router.push(`${PAGE_URL.TRANSACTION_CONFIRMATION_DETAILS}/${requestId}`)
      } else {
        showToast(message, '', 'circleX', 'error', 'close', 'bottom-left')
      }
    } catch (error) {
      console.error('submit checkout order: ', error)
    } finally {
      setIsLoading(false)
    }
  }

  const canSubmitWithApptOrders = useCallback(() => {
    //Get the numbers of With-Appointment orders that required a prescription
    const withApptPrescription = withApptOrderCheckout().filter(
      a => a.isPrescriptionRequired,
    ).length

    //Check both walk-in and with-appointment uploaded files errors
    const hasFileErrors = withApptPrescriptionFiles.some(
      file => file.hasTypeError || file.hasSizeError,
    )
    //Check if the user has orders with required prescription but did not uploaded a file
    const isMissingApptPrescription =
      withApptPrescription > 0 && withApptPrescriptionFiles.length === 0

    return isMissingApptPrescription || hasFileErrors
  }, [withApptOrderCheckout, withApptPrescriptionFiles])

  const canSubmitWalkInOrders = useCallback(() => {
    //Get the numbers of walk-in orders that required a prescription
    const walkInPrescription = walkInOrderCheckout().filter(
      a => a.isPrescriptionRequired,
    ).length

    //Check both walk-in and with-appointment uploaded files errors
    const hasFileErrors = walkInPrescriptionFiles.some(
      file => file.hasTypeError || file.hasSizeError,
    )

    //Check if the user has orders with required prescription but did not uploaded a file
    const isMissingWalkInPrescription =
      walkInPrescription > 0 && walkInPrescriptionFiles.length === 0

    return isMissingWalkInPrescription || hasFileErrors
  }, [walkInOrderCheckout, isLoading, walkInPrescriptionFiles])

  const filterOrderByDepartment: GroupedByDepartment =
    withApptOrderCheckout().reduce((acc, item) => {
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
    }, {} as GroupedByDepartment)
  return (
    <ContentContainer
      title="Checkout"
      className="max-w-[560px] min-h-[684px]"
      hasTitleButton={false}
      hasSubtitle={false}
      contentClassName="px-6 pt-4 pb-9">
      <div className="flex flex-col gap-4">
        {/* Walk-in Orders Section*/}
        {walkInOrderCheckout().length > 0 && (
          <div className="space-y-2 flex flex-col gap-1">
            <RenderAppointmentDetails
              type={PROCEDURE_TYPE.WALKIN}
              checkupDate={
                appointmentDate && appointmentTimeSlot
                  ? `${formatDateTime(new Date(appointmentDate), DATETIME_FORMAT.MONTHNAME_DAY_YEAR)} (${appointmentTimeSlot?.replace(/^\d+-/, '')})`
                  : '-'
              }
              doctorName={walkInDrName || ''}
            />
            <hr className="border border-bagDivider w-full mx-auto" />
            <RenderWalkInOrders orders={walkInOrderCheckout()} />
            <RenderClinicLocation
              location={
                siteMappingFull[location as keyof typeof siteMappingFull]
              }
            />
            <hr className="border border-bagDivider w-full mx-auto" />
            <FileUpload
              header="Upload file if any"
              subHeader="Prescriptions, Images, Diagnostics, etc.. Only PDF and Image files are supported"
              allowedFormat={ALLOWED_FILE_FORMAT}
              showRequiredComponents
              onFileSelect={files => handleWalkInFileSelected(files)}
              buttonText="Attach File"
              maxFileUpload={5}
            />
            <hr className="border border-bagDivider w-full mx-auto" />
            <RenderOrderSummary amount={walkInTotalAmount} />
            <hr className="border border-bagDivider w-full mx-auto" />
          </div>
        )}
        {/* With Appointment Orders Section*/}
        {withApptOrderCheckout().length > 0 && (
          <div className="space-y-2 flex flex-col gap-1">
            <RenderAppointmentDetails doctorName={requestingDrName || ''} />
            <hr className="border border-bagDivider w-full mx-auto" />
            <RenderAppointmentOrders orders={filterOrderByDepartment} />
            <RenderClinicLocation
              location={
                siteMappingFull[location as keyof typeof siteMappingFull]
              }
            />
            <hr className="border border-bagDivider w-full mx-auto" />
            <FileUpload
              header="Upload file if any"
              subHeader="Prescriptions, Images, Diagnostics, etc.. Only PDF and Image files are supported"
              allowedFormat={ALLOWED_FILE_FORMAT}
              showRequiredComponents
              onFileSelect={files => handleWithAppointmentFileSelected(files)}
              buttonText="Attach File"
              maxFileUpload={5}
            />{' '}
            <hr className="border border-bagDivider w-full mx-auto" />
            <RenderOrderSummary amount={withApptTotalAmount} />{' '}
            <hr className="border border-bagDivider w-full mx-auto" />
          </div>
        )}
        {/* Form footer Section*/}
        <div className="flex flex-col gap-1">
          <div className="bg-lightYellow py-4 px-3 rounded-lg">
            <p className="body-regular !text-xs text-textPrimary">
              Note: This appointment shall undergo booking confirmation prior
              payment.
            </p>
          </div>
        </div>
        <hr className="border border-bagDivider w-full mx-auto" />
        <div className="flex flex-col gap-1 mt-2">
          <div className="flex flex-row justify-between items-start mb-4">
            <div className="flex flex-row items-center gap-1">
              <p className="h5-semibold text-textPrimary">
                Amount to pay{' '}
                <span className="caption-regular text-gray-500">
                  &#40;incl. VAT&#41;
                </span>
              </p>
            </div>
            <p className="h5-semibold text-textPrimary">
              {formatAmount(walkInTotalAmount + withApptTotalAmount)}
            </p>
          </div>
          <Button
            size="lg"
            onClick={handleSubmitRequest}
            disabled={
              canSubmitWalkInOrders() || canSubmitWithApptOrders() || isLoading
            }
            className="confirm-button w-full">
            Submit Request
          </Button>
        </div>
      </div>
    </ContentContainer>
  )
}

export default DxBagCheckoutPage
