/*
 * Created Date: March 6th 2025, 8:18:27 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: August 19th 2025, 9:43:53 am
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { FC, ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { isEqual, sum } from 'lodash'
import { Trash2Icon } from 'lucide-react'
import ContentContainer from '@/components/layouts/ContentContainer'
import DateTimeSlotPickerLayout from '@/components/layouts/forms/DateTimeSlotPickerLayout'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import AutoComplete from '@/components/ui/input/Autocomplete'
import DiagnosticBagItemToggle from '@/components/ui/input/DiagnosticBagItemToggle'
import DiagnosticBagItemToggleGroup from '@/components/ui/input/DiagnosticBagItemToggleGroup'
import MyBagEmptyState from '@/components/ui/placeholder/MyBagEmptyState'
import useFetchDiagnosticMyBag from '@/lib/fetchDiagnosticMyBag'
import SiteIcon from '@/public/icons/diagnostics/site.svg'
import CircleSiteIcon from '@/public/icons/self-service/circle-site.svg'
import {
  deleteProceduresInBag,
  getNormalizedDiagnosticTimeSlots,
  updateMyDiagnosticBag,
  updateMyDxBagByProductCode,
} from '@/services/diagnosticService'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  APPOINTMENT_CATEGORY,
  BRANCH_LIST_CODES,
  DATETIME_FORMAT,
  PAGE_URL,
  PROCEDURE_TYPE,
  siteMappingFull,
  siteOptions,
} from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

type DxBagOrderProps = {
  source: DxOrderType[]
  onDataUpdate: (_orders: DxOrderType[]) => void
}
type AppointmentDetailsProps = {
  type: string
}
type OrderSummaryProps = {
  label?: string
  total: number
  children?: ReactNode
}
const MyDiagnosticOutpatientBagPage: FC = () => {
  const router = useRouter()
  const [walkinOrders, setWalkinOrders] = useState<DxOrderType[]>([])
  const [appointmentOrders, setAppointmentOrders] = useState<DxOrderType[]>([])
  const [walkinOrGrandTotal, setWalkinOrderGrandTotal] = useState<number>(0)
  const [appointmentOrderGrandTotal, setAppointmentOrderGrandTotal] =
    useState<number>(0)
  const [checkoutOrders, setCheckoutOrders] = useState<DxOrderType[]>([])
  const {
    updateDxOrderById,
    location: bagLocation,
    appointmentDate,
    appointmentTimeSlot,
    setWalkinApptDate,
    setWalkinApptTimeSlot,
    walkInOrders: bagWalkinOrders,
    appointmentOrders: bagAppointmentOrders,
    setWithApptOrderDate,
    setWithApptOrderTimeSlot,
    deleteSelectedItems,
  } = useDxBagStore()

  const { dynamicSearchParams, setDynamicSeachParams } = useDiagnosticStore()

  const handleOnDataUpdate = (orders: DxOrderType[], type: string) => {
    if (type === PROCEDURE_TYPE.WALKIN) {
      setWalkinOrders(orders)
    }

    if (type === PROCEDURE_TYPE.APPOINTMENT) {
      setAppointmentOrders(orders)
    }
  }
  const handleBackClick = () => {
    router.push(PAGE_URL.OUTPATIENT_DIAGNOSTICS)
  }

  useEffect(() => {
    if (!isEqual(walkinOrders, bagWalkinOrders)) {
      setWalkinOrders(bagWalkinOrders)
    }

    if (!isEqual(appointmentOrders, bagAppointmentOrders)) {
      setAppointmentOrders(bagAppointmentOrders)
    }

    const checkoutOrders = [...bagWalkinOrders, ...bagAppointmentOrders].filter(
      a => a.isSelected === true,
    )
    setCheckoutOrders(checkoutOrders)
  }, [bagWalkinOrders, bagAppointmentOrders])

  /* Calculate Walk-In Order Grand Total based on isSelected */
  useEffect(() => {
    walkinOrders.forEach(order =>
      updateDxOrderById(order, PROCEDURE_TYPE.WALKIN),
    )

    const totalAmount = walkinOrders
      .filter(item => item.isSelected)
      .reduce((sum, item) => sum + (item.price ?? 0), 0)

    setWalkinOrderGrandTotal(totalAmount)
  }, [walkinOrders])

  /* Calculate With-Appointment Order Grand Total based on isSelected */
  useEffect(() => {
    appointmentOrders.forEach(order =>
      updateDxOrderById(order, PROCEDURE_TYPE.APPOINTMENT),
    )
    const totalAmount = appointmentOrders
      .filter(item => item.isSelected)
      .reduce((sum, item) => sum + (item.price ?? 0), 0)

    setAppointmentOrderGrandTotal(totalAmount)
  }, [appointmentOrders])

  const updateWalkInAppointmentDate = async () => {
    if (
      !appointmentTimeSlot ||
      !appointmentDate ||
      isNaN(Date.parse(appointmentDate))
    )
      return

    const payload = {
      appointmentDate: formatDateTime(
        new Date(appointmentDate ?? ''),
        DATETIME_FORMAT.YEAR_MONTH_DATE,
      ),
      timeSlot: appointmentTimeSlot,
    }

    await updateMyDiagnosticBag({
      site: BRANCH_LIST_CODES[dynamicSearchParams?.siteId as number],
      payload,
    })
  }
  const handleOnChangeWalkInAppointmentDate = (
    date?: string,
    timeSlot?: Option,
  ) => {
    setWalkinApptDate(date)
    setWalkinApptTimeSlot(timeSlot?.label)
  }

  /* Update WalkIn Order Appointment Date */
  useEffect(() => {
    updateWalkInAppointmentDate()
  }, [appointmentDate, appointmentTimeSlot])

  const updateOrderByProductCode = async (
    productCode: string,
    site: string,
    date: string,
    timeSlot: string,
  ) => {
    const payload: DiagnosticUpdateProcedureRequestType = {
      appointmentDate: formatDateTime(new Date(date), DATETIME_FORMAT.ISO),
      timeSlot,
    }
    const { success } = await updateMyDxBagByProductCode({
      site,
      productCode,
      payload,
    })

    if (success) {
      setWithApptOrderDate(date, productCode)
      setWithApptOrderTimeSlot(productCode, timeSlot)
    }
  }
  const onWithApptItemDateTimeChange = (
    productCode: string,
    date: string,
    timeSlot: string,
  ) => {
    updateOrderByProductCode(
      productCode,
      BRANCH_LIST_CODES[dynamicSearchParams?.siteId as number],
      date,
      timeSlot,
    )
  }

  const handleOnDeleteProcedure = async () => {
    const productCodes: string[] = checkoutOrders.map(item => item.productCode)
    const site: string =
      BRANCH_LIST_CODES[dynamicSearchParams?.siteId as number]

    const { success } = await deleteProceduresInBag(productCodes, site)

    if (success) {
      deleteSelectedItems()
    }
  }
  const RenderCartDeleteButton: React.FC = () => {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center gap-2 text-red-500 hover:bg-transparent disabled:text-gray-500"
        disabled={!checkoutOrders.length}
        onClick={handleOnDeleteProcedure}>
        <Trash2Icon size={20} />
      </Button>
    )
  }

  const RenderAppointmentDetails = ({
    type,
  }: AppointmentDetailsProps): ReactNode => {
    const onFetchTimeSlots = async () => {
      return await getNormalizedDiagnosticTimeSlots()
    }
    return (
      <div className="flex flex-col gap-4">
        <div className="w-full">
          <div className="flex flex-row gap-3">
            <div>
              <Image src={CircleSiteIcon} alt="" width={40} height={40} />
            </div>
            <div className="flex flex-col">
              <p className="body-bold text-textPrimary">Appointment Details</p>
              <p className="body-regular text-textPrimary">
                {siteMappingFull[bagLocation as keyof typeof siteMappingFull]}
              </p>
            </div>
          </div>
        </div>
        {type === PROCEDURE_TYPE.WALKIN && (
          <DateTimeSlotPickerLayout
            label="Check-Up Date"
            dateValue={appointmentDate}
            timeValue={appointmentTimeSlot}
            onSelectedChange={handleOnChangeWalkInAppointmentDate}
            onFetchTimeSlots={onFetchTimeSlots}
          />
        )}
        <hr className="border border-bagDivider w-full mx-auto" />
      </div>
    )
  }

  const RenderWithApptDxBagItems = ({
    source,
    onDataUpdate,
  }: DxBagOrderProps): ReactNode => {
    return (
      <div className="flex flex-col">
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={[APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES]}>
          <AccordionItem
            key="Diagnostics and Procedures"
            value={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
            className="flex flex-col gap-3 py-3">
            <AccordionTrigger
              disabled={true}
              className="p-0 hover:no-underline normal-case font-poppins-bold text-base">
              <p className="h6-bold text-textPrimary">
                Diagnostics and Procedures
              </p>
            </AccordionTrigger>
            <AccordionContent>
              <DiagnosticBagItemToggleGroup
                value={source}
                onSelectChange={onDataUpdate}
                onDateTimeChange={onWithApptItemDateTimeChange}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    )
  }

  const RenderWalkInDxBagItems = ({
    source,
    onDataUpdate,
  }: DxBagOrderProps): ReactNode => {
    return (
      <div className="flex flex-col">
        <Accordion
          type="multiple"
          className="w-full"
          defaultValue={[APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES]}>
          <AccordionItem
            key="Diagnostics and Procedures"
            value={APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES}
            className="flex flex-col gap-3 py-3">
            <AccordionTrigger
              disabled={true}
              className="p-0 hover:no-underline normal-case font-poppins-bold text-base">
              <p className="h6-bold text-textPrimary">
                Diagnostics and Procedures
              </p>
            </AccordionTrigger>
            <AccordionContent>
              <DiagnosticBagItemToggle
                value={source}
                onSelectChange={onDataUpdate}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    )
  }
  const RenderOrderSummary: React.FC<OrderSummaryProps> = ({
    label = 'Order summary',
    total,
    children,
  }) => {
    return (
      <div className="flex flex-col gap-2 py-3">
        <div className="flex flex-row justify-between items-start">
          <div className="flex flex-row items-center gap-1">
            <p className="h6-semibold text-textPrimary">{label}</p>
            <span className="caption-regular text-gray-500">
              &#40;incl. VAT&#41;
            </span>
          </div>
          <p className="h5-semibold text-textPrimary">{formatAmount(total)}</p>
        </div>
        {children}
      </div>
    )
  }

  const RenderBagSiteSelector: React.FC = () => {
    const { fetchDiagnosticMyBag } = useFetchDiagnosticMyBag()
    const onSelectSite = async (selectedValue: string) => {
      setDynamicSeachParams({
        ...dynamicSearchParams,
        siteId: BRANCH_LIST_CODES.indexOf(selectedValue),
      })

      await fetchDiagnosticMyBag(selectedValue)
    }
    return (
      <div className="flex flex-row items-center gap-3">
        <Image
          src={SiteIcon}
          alt="calendar-icon"
          width={35}
          objectFit="contain"
        />
        <div className="w-full">
          <p className="body-bold text-textPrimary">
            Site <span className="text-error">*</span>
          </p>
          <AutoComplete
            hideLeftIcon
            options={siteOptions}
            emptyMessage="Oops! No results found."
            setValue={selectedValue => onSelectSite(selectedValue.value)}
            placeholder="Select Site"
            onDropdown={(reference, onValueChange) => {
              if (reference) {
                reference.current?.focus()
                onValueChange('')
              }
            }}
          />
        </div>
      </div>
    )
  }

  //TODO: Button disabled state only based on walkin orders
  const RenderMyBagNextButton: React.FC = () => {
    return (
      <Button
        size="lg"
        className="confirm-button w-full"
        disabled={!checkoutOrders.length}
        onClick={() =>
          router.push(PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_BAG_CHECKOUT)
        }>
        Next
      </Button>
    )
  }
  return (
    <>
      <ContentContainer
        title="My Bag"
        className="max-w-[560px] min-h-[684px]"
        hasTitleButton={true}
        titleCustomButton={<RenderCartDeleteButton />}
        hasSubtitle={false}
        contentClassName="px-6 pt-4 pb-9"
        onBack={() => handleBackClick()}>
        {walkinOrders.length > 0 || appointmentOrders.length > 0 ? (
          <div className="flex flex-col gap-4">
            {/* Walkin Orders */}
            {walkinOrders.length > 0 && (
              <div className="space-y-2 mt-2">
                <p className="h5-bold text-textPrimary">Walk-In</p>
                {RenderAppointmentDetails({ type: PROCEDURE_TYPE.WALKIN })}
                {RenderWalkInDxBagItems({
                  source: walkinOrders,
                  onDataUpdate: orders =>
                    handleOnDataUpdate(orders, PROCEDURE_TYPE.WALKIN),
                })}
                <RenderOrderSummary total={walkinOrGrandTotal}>
                  <div className="bg-lightYellow py-4 px-3 rounded-lg">
                    <p className="body-regular !text-xs text-textPrimary">
                      Note: This appointment shall undergo booking confirmation
                      prior payment.
                    </p>
                  </div>
                </RenderOrderSummary>

                <hr className="border border-bagDivider w-full mx-auto" />
              </div>
            )}
            {/* With Appointment Orders */}
            {appointmentOrders.length > 0 && (
              <div className="space-y-2 mt-2">
                <p className="h5-bold text-textPrimary">With Appointment</p>
                {RenderAppointmentDetails({ type: PROCEDURE_TYPE.APPOINTMENT })}
                {RenderWithApptDxBagItems({
                  source: appointmentOrders,
                  onDataUpdate: orders =>
                    handleOnDataUpdate(orders, PROCEDURE_TYPE.APPOINTMENT),
                })}
                <RenderOrderSummary total={appointmentOrderGrandTotal}>
                  <div className="bg-lightYellow py-4 px-3 rounded-lg">
                    <p className="body-regular !text-xs text-textPrimary">
                      Note: This appointment shall undergo booking confirmation
                      prior payment.
                    </p>
                  </div>
                </RenderOrderSummary>
                <hr className="border border-bagDivider w-full mx-auto" />
                <RenderOrderSummary
                  label="Amount to pay"
                  total={sum([
                    appointmentOrderGrandTotal,
                    walkinOrGrandTotal,
                  ])}></RenderOrderSummary>
              </div>
            )}
            <RenderMyBagNextButton />
          </div>
        ) : (
          <>
            <RenderBagSiteSelector />
            <MyBagEmptyState />
            <RenderOrderSummary total={0} label="Amount to pay" />
            <RenderMyBagNextButton />
          </>
        )}
      </ContentContainer>
    </>
  )
}

export default MyDiagnosticOutpatientBagPage
