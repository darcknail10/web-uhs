import { FC, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { debounce } from 'lodash'
import { Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CalendarModal from '@/components/ui/modal/CalendarModal'
import TimeSlotModal from '@/components/ui/modal/TimeSlotModalV2'
import PencilIcon from '@/public/icons/pencil.svg'
import PointerIcon from '@/public/icons/pointer-finger-chh-green.svg'
import CalendarIcon from '@/public/icons/self-service/circle-calendar.svg'
import { convertToHHMMSS, formatDateTime } from '@/utils/datetimeHelper'
import {
  DATE_TIMESLOT_PICKER_VARIANT_TYPE,
  DATETIME_FORMAT,
} from '@/utils/fixtures'

interface IDateTimeSlotPickerLayoutProps {
  label: string
  dateValue?: string
  timeValue?: string
  onSelectedChange: (_date: string, _timeSlot: Option) => void
  onFetchDates?: (
    params: DiagnosticAvailableDatesRequestType,
  ) => Promise<GetGenericResponseType>
  onFetchTimeSlots?: (date: string) => Promise<Option[]>
  dateParams?: DiagnosticAvailableDatesRequestType
  variant?: string
}
interface IDatePickerVariantLayoutProps {
  label: string
  dateValue?: string
  timeValue?: string
}
interface IPrimaryLayoutProps extends IDatePickerVariantLayoutProps {
  handleOpenCalendarModal: () => void
}
/* Date picker Layout variants */
const PrimaryLayout: FC<IPrimaryLayoutProps> = ({
  label,
  dateValue,
  timeValue,
  handleOpenCalendarModal,
}) => (
  <>
    <div className="flex flex-row items-center gap-3">
      <div className="flex-shrink-0 self-start">
        <Image
          src={CalendarIcon}
          alt="calendar-icon"
          width={40}
          objectFit="contain"
        />
      </div>
      <div>
        <p className="body-regular text-textPrimary">{label}</p>
        <p className="body-regular font-bold text-textPrimary">
          {dateValue
            ? formatDateTime(
                new Date(dateValue),
                DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
              )
            : '-'}
          {timeValue && ` (${timeValue})`}
        </p>
      </div>
      <Button
        variant="ghost"
        size="lg"
        className="rounded-full ml-auto w-fit h-fit px-2"
        onClick={handleOpenCalendarModal}>
        <Image
          src={PencilIcon}
          alt="pencil-icon"
          width={24}
          objectFit="contain"
        />
      </Button>
    </div>
  </>
)
interface ISecondaryLayoutProps extends IDatePickerVariantLayoutProps {
  handleOpenCalendarModal: () => void
}
const SecondaryLayout: FC<ISecondaryLayoutProps> = ({
  label,
  dateValue,
  timeValue,
  handleOpenCalendarModal,
}) => (
  <div className="flex flex-row items-center gap-3">
    <div className="flex-shrink-0 self-start">
      <Image
        src={CalendarIcon}
        alt="calendar-icon"
        width={40}
        objectFit="contain"
      />
    </div>
    <div>
      <p className="body-regular text-textPrimary">{label}</p>
      <p className="body-regular font-bold text-textPrimary">
        {dateValue
          ? formatDateTime(
              new Date(dateValue),
              DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
            )
          : '-'}
        {timeValue && ` (${timeValue})`}
      </p>
      <Button
        variant="plain"
        className="flex flex-row items-center gap-1 hover:cursor-pointer w-fit px-0"
        onClick={handleOpenCalendarModal}>
        <Image src={PointerIcon} alt="" />
        <h6 className="text-primaryIcon">Pick Date and Time</h6>
      </Button>
    </div>
  </div>
)

interface ITertiaryLayoutProps extends IDatePickerVariantLayoutProps {
  handleOpenCalendarModal: () => void
}
const TertiaryLayout: FC<ITertiaryLayoutProps> = ({
  label,
  dateValue,
  handleOpenCalendarModal,
}) => (
  <div className="flex justify-between w-full text-sm border border-stroke rounded-md normal-case p-2 items-center">
    {dateValue ? (
      <p className="text-xs/4 text-gray-700">
        {formatDateTime(
          new Date(dateValue),
          DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
        )}
      </p>
    ) : (
      <p className="text-sm text-muted-foreground">{label}</p>
    )}
    <Calendar
      onClick={handleOpenCalendarModal}
      className="text-muted-foreground outline-stroke rounded p-0.5 cursor-pointer"
      size={20}
    />
  </div>
)

interface IQuaternaryLayoutProps extends IDatePickerVariantLayoutProps {
  handleOpenCalendarModal: () => void
}
const QuaternaryLayout: FC<IQuaternaryLayoutProps> = ({
  label,
  dateValue,
  timeValue,
  handleOpenCalendarModal,
}) => (
  <div className="flex justify-between w-full text-sm border border-stroke rounded-md normal-case p-2 items-center">
    {dateValue || timeValue ? (
      <p className="text-xs/4 text-gray-700">
        {dateValue
          ? formatDateTime(
              new Date(dateValue),
              DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
            )
          : '-'}
        {timeValue && ` (${timeValue})`}
      </p>
    ) : (
      <p className="text-sm text-muted-foreground">{label}</p>
    )}
    <Calendar
      onClick={handleOpenCalendarModal}
      className="text-muted-foreground outline-stroke rounded p-0.5 cursor-pointer"
      size={20}
    />
  </div>
)

//TODO: Fix duplicate fetch of dates on initial load
const DateTimeSlotPickerLayout: React.FC<IDateTimeSlotPickerLayoutProps> = ({
  label,
  timeValue,
  dateValue,
  onSelectedChange,
  dateParams,
  onFetchDates,
  onFetchTimeSlots,
  variant = DATE_TIMESLOT_PICKER_VARIANT_TYPE.PRIMARY,
}: IDateTimeSlotPickerLayoutProps) => {
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState<boolean>(false)
  const [isTimeSlotModalOpen, setIsTimeSlotModalOpen] = useState<boolean>(false)
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [unavailableDates, setUnavailableDates] = useState<string[]>([])
  const [availableTimeSlots, setAvailableTimeSlots] = useState<Option[]>()
  const [hasConfirmedTimeSlot, setHasConfirmedTimeSlot] = useState(false)
  const [currentViewDate, setCurrentViewDate] =
    useState<DiagnosticAvailableDatesRequestType>()
  const [hasError, setHasError] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // Store the initial value for month
  const currentMonthRef = useRef(dateParams?.month)
  // Fetch on 'month/year' change (view date change)
  useEffect(() => {
    const fetchDatesOnViewChange = async () => {
      //Fetch new available dates based on month or year changes
      try {
        // Prevent fetch on 'Day' change
        if (
          currentViewDate?.month !== currentMonthRef.current &&
          isCalendarModalOpen
        ) {
          const result = await onFetchDates?.(currentViewDate ?? {})
          setUnavailableDates(result?.data ?? [])
        }
        // Store the current month view
        currentMonthRef.current = currentViewDate?.month
      } catch (error) {
        console.error('Error fetching dates:', error)
        setHasError(true)
      }
    }

    if (currentViewDate) {
      fetchDatesOnViewChange()
    }
  }, [currentViewDate])

  // Fetch when modal first opens
  useEffect(() => {
    const fetchInitialDates = async () => {
      try {
        const result = await onFetchDates?.(dateParams ?? {})
        setUnavailableDates(result?.data ?? [])
      } catch (error) {
        console.error('Error fetching dates:', error)
        setHasError(true)
      }
    }
    if (isCalendarModalOpen) {
      fetchInitialDates()
    }
  }, [isCalendarModalOpen])

  const getTimeSlots = async (date: string) => {
    setIsLoading(true)
    try {
      const result: Option[] | undefined = await onFetchTimeSlots?.(date)
      const now: Date = new Date()
      const isToday: boolean =
        new Date(date).toDateString() === now.toDateString()

      const availableSlotOptions: Option[] | undefined = result
        ?.filter(slot => {
          if (!isToday) return true

          const slotStart: string = slot.label.split('-')[0].trim()
          const slotStartDate: Date = new Date(
            `${date} ${convertToHHMMSS(slotStart)}`,
          )

          return slotStartDate.getTime() > now.getTime()
        })
        .map(item => ({
          label: item.label,
          value: item.value,
        }))

      setAvailableTimeSlots(availableSlotOptions)
    } catch (error) {
      console.error('Failed to fetch available timeslot', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCloseCalendarModal = () => {
    setIsCalendarModalOpen(false)
  }
  const handleOpenCalendarModal = () => {
    setIsCalendarModalOpen(true)
  }

  const handleDateSelected = (date: Date) => {
    const formattedDate = formatDateTime(date, DATETIME_FORMAT.MONTH_DAY_YEAR)
    setIsCalendarModalOpen(false)
    if (onFetchTimeSlots) {
      setSelectedDate(formattedDate)
      getTimeSlots(formattedDate)
      setIsTimeSlotModalOpen(true)
    } else {
      onSelectedChange(formattedDate, {
        value: '',
        label: '',
      })
    }
  }

  const handleSetTimeSlot = (timeSlot: Option) => {
    onSelectedChange(selectedDate, timeSlot)
  }

  const handleTimeSlotCancelled = () => {
    setIsTimeSlotModalOpen(false)
    setIsCalendarModalOpen(true)
  }

  const handleTimeSlotConfirmed = () => {
    setIsTimeSlotModalOpen(false)
    setIsCalendarModalOpen(false)
  }

  const handleCloseTimeSlotModal = () => {
    setIsTimeSlotModalOpen(false)

    if (!hasConfirmedTimeSlot) {
      setIsCalendarModalOpen(true)
    }
    setHasConfirmedTimeSlot(false)
  }

  const debounceTempDateChanged = debounce((value: Date) => {
    if (dateParams?.productCode) {
      const month: number = value.getMonth() + 1 //Adding +1 because getMonth is a zero-based index
      const year: number = value.getFullYear()

      setCurrentViewDate({
        ...dateParams,
        month,
        year,
      })
    }
  }, 500)

  const onTempDateChanged = (value: Date) => {
    debounceTempDateChanged(value)
  }

  return (
    <>
      {variant === DATE_TIMESLOT_PICKER_VARIANT_TYPE.PRIMARY && (
        <PrimaryLayout
          dateValue={dateValue}
          timeValue={timeValue}
          label={label}
          handleOpenCalendarModal={handleOpenCalendarModal}
        />
      )}
      {variant === DATE_TIMESLOT_PICKER_VARIANT_TYPE.SECONDARY && (
        <SecondaryLayout
          dateValue={dateValue}
          timeValue={timeValue}
          label={label}
          handleOpenCalendarModal={handleOpenCalendarModal}
        />
      )}
      {variant === DATE_TIMESLOT_PICKER_VARIANT_TYPE.TERTIARY && (
        <TertiaryLayout
          label={label}
          dateValue={dateValue}
          timeValue={timeValue}
          handleOpenCalendarModal={handleOpenCalendarModal}
        />
      )}
      {variant === DATE_TIMESLOT_PICKER_VARIANT_TYPE.QUATERNARY && (
        <QuaternaryLayout
          label={label}
          dateValue={dateValue}
          timeValue={timeValue}
          handleOpenCalendarModal={handleOpenCalendarModal}
        />
      )}
      <CalendarModal
        setDate={value => handleDateSelected(value as Date)}
        isOpen={!isTimeSlotModalOpen && isCalendarModalOpen}
        onClose={handleCloseCalendarModal}
        date={new Date(dateValue ?? Date.now())}
        disabledDates={unavailableDates.map(date => new Date(date))}
        onTempDateChange={onTempDateChanged}
        hasError={hasError}
      />
      <TimeSlotModal
        timeSlots={availableTimeSlots}
        setTime={value => handleSetTimeSlot(value)}
        selectedDate={new Date(selectedDate)}
        isOpen={!isCalendarModalOpen && isTimeSlotModalOpen}
        onClose={handleCloseTimeSlotModal}
        onTimeSlotConfirmed={handleTimeSlotConfirmed}
        onCancel={handleTimeSlotCancelled}
        isLoading={isLoading}
      />
    </>
  )
}

export default DateTimeSlotPickerLayout
