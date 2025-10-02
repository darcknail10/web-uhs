/*
 * Created Date: June 25th 2025, 4:33:59 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 25th 2025, 4:39:12 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

type ProfessionalFeeModeType = 'OK' | 'PF' | 'PF OK'

type DiagnosisDataType = {
  admitting_diagnosis: string
  admitting_diagnosis2: string
  final_diagnosis: string
}

type GetDiagnosisResponseType = {
  data: DiagnosisDataType | null
  message: string
  isOK: boolean
}
