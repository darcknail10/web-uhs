type InPatientStatsType = {
  admitted: string
  for_discharge: string
  total: string
}

type ErPatientStatsType = {
  total: string
  total_discharged: string
  total_registered: string
}

type DokiDashboardInfoType = {
  current_in_patients: InPatientStatsType
  current_er_patients: ErPatientStatsType
  past12_months: TrendDataType[]
  past30_days: TrendDataType[]
}

type GetdokiDashboardInfoResponseType = {
  data: DokiDashboardInfoType | null
  isOK: boolean
}

type TrendDataType = {
  date: string
  value: number
}

type CaseRatesRequestType = {
  case_class: string
  case_code: string
  case_desc: string
}

type CaseRatesResponseDataType = {
  case_code: string
  case_desc: string
  case_exemp: string | null
  case_group: number
  case_hb: number
  case_pf: number
  case_status: string
  case_total: number
  case_type: string
  is_covid: boolean
}

type CaseRatesDataType = {
  payload: CaseRatesRequestType
}

type DokiNotificationDataType = {
  _id: string
  appReceiver: string
  message: string
  messageType: string
  recipientId: string
  status: number
  dateTimeSend: string
  dateTimeRead: string | null
  urlRedirect: string
  dateTimeIn: string
  accountNo: string
}

type DokiNotificationResponseType = UserNotificationResponseType &
  DokiNotificationDataType

type DokiNotificationCardPropsType = DokiNotificationDataType & {
  formattedDate: string
}

type GroupedDokiNotificationCardPropsType = {
  formattedDate: string
  date: string
  data: DokiNotificationDataType[]
}

type CaseRatesInputPropsType = {
  id: string
  label: string
  type: string
  value?: string
  onChange?: (_value: string) => void
  maxLength?: number
}
