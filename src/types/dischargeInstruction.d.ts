/*
 * Created Date: July 18th 2025, 4:36:06 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 21st 2025, 1:36:21 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type DischargeInstructionsDataType = {
  patient_no: string
  account_no: string
  name: string
  room_no: string
  date_admitted: string
  ap_dr_code: string
  ds_approve_by: string | null
  ds_approve_name: string | null
  ds_approve_date: string | null
  resi_dr_code: string | null
  resi_ds_approved_by: string | null
  resi_ds_aapprove_name: string | null
  resi_ds_approve_date: string
  ds_status: string
}

type GetDischargeInstructionsListResponseType = {
  data: DischargeInstructionsDataType[]
  message: string
  is_ok: boolean
}

type DischargeInstructionHistoricalDataType = {
  admission_no: string
  attending_physician: string
  discharged_date: string
}

interface HistoricalDischargeInstructionsDataType
  extends DischargeInstructionsDataType {
  patient_no: string
  first_name: string
  middle_name: string
  last_name: string
  history: DischargeInstructionHistoricalDataType[]
}

type GetHistoricalDischargeInstructionsListResponseType = {
  data: HistoricalDischargeInstructionsDataType[]
  message: string
  is_ok: boolean
}

type HistoricalDischargeInstructionPdfFileResponseType = {
  data: Blob | null
  message: string
  isOK: boolean
}
