/*
 * Created Date: June 20th 2025, 6:26:51 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 12th 2025, 3:09:14 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { HOME_PAGE, NO } from '@/utils/fixtures'

const DOKI_PREFIX = '/doki'

export const PHIC_SEARCH_URL = 'https://www.philhealth.gov.ph/services/acr/'

export const DOCTOR_PORTAL_URL = {
  HOME: HOME_PAGE.DOCTOR,
  HELP: `${HOME_PAGE.DOCTOR}/help`,
  INPATIENT: `${HOME_PAGE.DOCTOR}/inpatient`,
  INPATIENT_DETAILS: `${HOME_PAGE.DOCTOR}/inpatient/details`,
  INPATIENT_DIAGNOSTIC_RESULTS: `${HOME_PAGE.DOCTOR}/inpatient/details/diagnostic-results`,
  INPATIENT_PROGRESS_NOTES: `${HOME_PAGE.DOCTOR}/inpatient/progress`,
  INPATIENT_PROGRESS_NOTES_PER_DAY: `${HOME_PAGE.DOCTOR}/inpatient/progress/per-day`,
  ERPATIENT: `${HOME_PAGE.DOCTOR}/er-patients`,
  ERPATIENT_DIAGNOSTIC_RESULTS: `${HOME_PAGE.DOCTOR}/er-patients/details/diagnostic-results`,
  ERPATIENT_DETAILS: `${HOME_PAGE.DOCTOR}/er-patients/details`,
  CLINIC: `${HOME_PAGE.DOCTOR}/clinic`,
  TERMS_AND_CONDITIONS: `${HOME_PAGE.DOCTOR}/terms-and-conditions`,
  PROFESSIONAL_FEE: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/inpatient/details/${admissionNo}/professional-fee`,
  PROFESSIONAL_FEE_UPDATE: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/inpatient/details/${admissionNo}/professional-fee/update`,
  PROFESSIONAL_FEE_REVIEW: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/inpatient/details/${admissionNo}/professional-fee/review`,
  PROFESSIONAL_FEE_VIEW: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/inpatient/details/${admissionNo}/professional-fee/view`,
  PROGRESS_NOTES_HISTORY: `${HOME_PAGE.DOCTOR}/progress-notes-history`,
  MEDICAL_ABSTRACT: `${HOME_PAGE.DOCTOR}/medical-abstract`,
  FINAL_DX_MED_CERT: `${HOME_PAGE.DOCTOR}/final-dx-med-cert`,
  ERPATIENT_PROFESSIONAL_FEE: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/er-patients/details/${admissionNo}/professional-fee`,
  ERPATIENT_PROFESSIONAL_FEE_UPDATE: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/er-patients/details/${admissionNo}/professional-fee/update`,
  ERPATIENT_PROFESSIONAL_FEE_REVIEW: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/er-patients/details/${admissionNo}/professional-fee/review`,
  ERPATIENT_PROFESSIONAL_FEE_VIEW: (admissionNo: string) =>
    `${HOME_PAGE.DOCTOR}/er-patients/details/${admissionNo}/professional-fee/view`,
  DISCHARGE_INSTRUCTIONS: `${HOME_PAGE.DOCTOR}/discharge-instructions`,
  NOTIFICATION_CENTER: `${HOME_PAGE.DOCTOR}/notification-center`,
  CASE_RATES: `${HOME_PAGE.DOCTOR}/case-rates`,
  NEWSFEED: `${HOME_PAGE.DOCTOR}/newsfeed`,
}

export const ENDPOINT = {
  DOKI_DASHBOARD_INFO: `${DOKI_PREFIX}/Dashboard/Info`,
  ER_PATIENT: `${DOKI_PREFIX}/erpatients`,
  ER_PATIENT_DETAILS: `${DOKI_PREFIX}/erpatientdetails`,
  INPATIENTS: `${DOKI_PREFIX}/Inpatients`,
  INPATIENT_DETAILS: `${DOKI_PREFIX}/Inpatients/Detail`,
  INPATIENT_DIAGNOSIS_DETAILS: `${DOKI_PREFIX}/Inpatients/Detail/Diagnosis`,
  INPATIENT_PROGRESS_NOTES: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotesPerAdmission`,
  INPATIENT_PROGRESS_NOTES_PER_DAY: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotesPerDay`,
  INPATIENT_PROGRESS_NOTES_PER_DAY_SUMMARY: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotesSummary`,
  INPATIENT_PROGRESS_NOTES_FOR_APPROVAL_COUNT: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotes/CheckForApproval`,
  INPATIENT_CODOCTORS: `${DOKI_PREFIX}/Inpatients/Detail/CoDoctors`,
  INPATIENT_HISTORICAL_INSTRUCTIONS: `${DOKI_PREFIX}/Inpatients/Detail/HistoricalDischargeInstruction`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_RETRIEVE_FOR_APPROVAL: `${DOKI_PREFIX}/DischargeInstruction/RetrieveForApproval`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_RETRIVE: `${DOKI_PREFIX}/DischargeInstruction/Retrieve`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_PDF: `/gw/DischargeInstruction/pdf`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_APPROVE_REVOKE: `${DOKI_PREFIX}/DischargeInstruction/ApproveRevokedDisInstructionDOKi`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_RETURN: `${DOKI_PREFIX}/DischargeInstructionAbstractRevision/InsertRevisionRemarks`,
  INPATIENT_DISCHARGED_INSTRUCTIONS_REVISION_HISTORY: `${DOKI_PREFIX}/DischargeInstructionAbstractRevision/RetrieveRevisionRemarks`,
  INPATIENT_TRANSFER_TO_COVER: `${DOKI_PREFIX}/Inpatients/TransferToCover`,
  FORGOT_PASSWORD: '/public/forgot-password/send-reset-link',
  RESET_PASSWORD: '/public/reset-password',
  REST_PASSWORD_EXPIRED: '/public/reset-password/expired',
  PROGRESS_NOTES_APRV_RVK: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotesApproval`,
  FINAL_DX_MED_CERT_LIST: `${DOKI_PREFIX}/discharge-diagnosis/RetrieveApproval`,
  PROGRESS_NOTES_HISTORY: `${DOKI_PREFIX}/Inpatients/ProgressNotes/PatientsHistory`,
  ADD_PROFESSIONAL_FEE: `${DOKI_PREFIX}/add-proffee`,
  UPDATE_PROFESSIONAL_FEE: `${DOKI_PREFIX}/update-proffee`,
  MEDICAL_ABSTRACT: `${DOKI_PREFIX}/MedicalAbstract/List`,
  MEDICAL_ABSTRACT_APRV_RVK: `${DOKI_PREFIX}/MedicalAbstract/ApproveOrRevoke`,
  MEDICAL_ABSTRACT_REVISION_REMARK_LIST: `${DOKI_PREFIX}/MedicalAbstract/RetrieveRevisionRemarks`,
  MEDICAL_ABSTRACT_ADD_REVISION_REMARKS: `${DOKI_PREFIX}/MedicalAbstract/InsertRevisionRemark`,
  MEDICAL_CERTIFICATE_RETURN: `${DOKI_PREFIX}/discharge-diagnosis/ReturnForRevision`,
  MEDICAL_CERTIFICATE_PDF: `/gw/doki/medcert/pdf`,
  PN_VIEW_COMMENTS: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotes/ViewComments`,
  PN_CHECK_COMMENTS: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotes/CheckComment`,
  PN_READ_COMMENTS: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotes/ReadComment`,
  PN_INSERT_COMMENTS: `${DOKI_PREFIX}/Inpatients/Detail/ProgressNotes/InsertComment`,
  DOCTOR_SAVED_SIGNATURE: `${DOKI_PREFIX}/discharge-diagnosis/GetSavedSignature`,
  DOCTOR_UPDATE_SIGNATURE: `${DOKI_PREFIX}/discharge-diagnosis/Approve`,
  DISCHARGE_INSTRUCTIONS_LIST: `${DOKI_PREFIX}/DischargeInstruction/RetrieveApproval`,
  DISCHARGE_INSTRUCTIONS_HISTORICAL_LIST: `${DOKI_PREFIX}/DischargeInstruction/Historical`,
  DISCHARGE_INSTRUCTIONS_VIEW_PDF: `/gw/DischargeInstruction/pdf`,
  NEWSFEED: `${DOKI_PREFIX}/newsfeed`,
  NOTIFICATION: '/api/doki-notification/',
  NOTIFICATION_READ: '/api/doki-notification/mark-as-read',
  DOKI_HELP: `${DOKI_PREFIX}/Help`,
}

export const DOCTOR_SIDEBAR_OPTION = {
  DASHBOARD: 'Dashboard',
  IN_PATIENTS: 'In-Patients',
  ER_PATIENTS: 'ER-Patients',
  CLINIC: 'Clinic',
  MORE: 'More Menu',
  NOTIFICATION_CENTER: 'Notification Center',
  PROGRESS_NOTES_HISTORY: 'Progress Notes History',
  FINAL_DX_MED_CERT: 'Final Dx | Med Cert',
  MEDICAL_ABSTRACT: 'Medical Abstract',
  DISCHARGE_INSTRUCTION: 'Discharge Instruction',
  CASE_RATES: 'Case Rates',
  PHIC_SEARCH: 'PHIC Search',
  NEWSFEED: 'News Feed',
  HELP: 'Help',
}

export const DOCTOR_SIDEBAR_MENU_OPTIONS = [
  { label: DOCTOR_SIDEBAR_OPTION.DASHBOARD, path: DOCTOR_PORTAL_URL.HOME },
  {
    label: DOCTOR_SIDEBAR_OPTION.IN_PATIENTS,
    path: DOCTOR_PORTAL_URL.INPATIENT,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.ER_PATIENTS,
    path: DOCTOR_PORTAL_URL.ERPATIENT,
  },
  // TODO: unhide later when Clinic+ is implemented { label: DOCTOR_SIDEBAR_OPTION.CLINIC, path: DOCTOR_PORTAL_URL.CLINIC },
]

// TODO: change path URLs as pages were being implemented
export const DOCTOR_SIDEBAR_MORE_MENU_OPTIONS = [
  {
    label: DOCTOR_SIDEBAR_OPTION.NOTIFICATION_CENTER,
    path: DOCTOR_PORTAL_URL.NOTIFICATION_CENTER,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.PROGRESS_NOTES_HISTORY,
    path: DOCTOR_PORTAL_URL.PROGRESS_NOTES_HISTORY,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.FINAL_DX_MED_CERT,
    path: DOCTOR_PORTAL_URL.FINAL_DX_MED_CERT,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.MEDICAL_ABSTRACT,
    path: DOCTOR_PORTAL_URL.MEDICAL_ABSTRACT,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.DISCHARGE_INSTRUCTION,
    path: DOCTOR_PORTAL_URL.DISCHARGE_INSTRUCTIONS,
  },
  {
    label: DOCTOR_SIDEBAR_OPTION.CASE_RATES,
    path: DOCTOR_PORTAL_URL.CASE_RATES,
  },
  { label: DOCTOR_SIDEBAR_OPTION.PHIC_SEARCH, path: DOCTOR_PORTAL_URL.HOME },
  {
    label: DOCTOR_SIDEBAR_OPTION.NEWSFEED,
    path: DOCTOR_PORTAL_URL.NEWSFEED,
  },
  { label: DOCTOR_SIDEBAR_OPTION.HELP, path: DOCTOR_PORTAL_URL.HELP },
]

export const PATIENT_STATUS = {
  ALL: 'All',
  ADMITTED: 'Admitted',
  FOR_DISCHARGE: 'For Discharge',
  REGISTERED: 'Registered',
}

export const PATIENT_STATUS_VALUE = {
  ALL: 'All',
  ADMITTED: 'AC',
  ER_FOR_DISCHARGE: 'ED',
  FOR_DISCHARGE: 'DN',
  REGISTERED: 'RE',
}

export const INPATIENT_STATUS_OPTIONS: Option[] = [
  { label: PATIENT_STATUS.ALL, value: PATIENT_STATUS.ALL },
  { label: PATIENT_STATUS.ADMITTED, value: PATIENT_STATUS_VALUE.ADMITTED },
  {
    label: PATIENT_STATUS.FOR_DISCHARGE,
    value: PATIENT_STATUS_VALUE.FOR_DISCHARGE,
  },
]

export const INPATIENT_STATUS_MAP: Record<string, string> = {
  [PATIENT_STATUS_VALUE.ALL]: PATIENT_STATUS.ALL,
  [PATIENT_STATUS_VALUE.ADMITTED]: PATIENT_STATUS.ADMITTED,
  [PATIENT_STATUS_VALUE.FOR_DISCHARGE]: PATIENT_STATUS.FOR_DISCHARGE,
}

export const ER_PATIENT_STATUS_OPTIONS: Option[] = [
  { label: PATIENT_STATUS.ALL, value: PATIENT_STATUS.ALL },
  { label: PATIENT_STATUS.REGISTERED, value: PATIENT_STATUS_VALUE.REGISTERED },
  {
    label: PATIENT_STATUS.FOR_DISCHARGE,
    value: PATIENT_STATUS_VALUE.ER_FOR_DISCHARGE,
  },
]

export const ER_PATIENT_STATUS_MAP: Record<string, string> = {
  [PATIENT_STATUS_VALUE.ALL]: PATIENT_STATUS.ALL,
  [PATIENT_STATUS_VALUE.REGISTERED]: PATIENT_STATUS.REGISTERED,
  [PATIENT_STATUS_VALUE.ER_FOR_DISCHARGE]: PATIENT_STATUS.FOR_DISCHARGE,
}

export const PHILHEALTH = 'PHIC'

export const PHILHEALTH_MEMBERSHIP_CODE = {
  MEMBER: 'M',
  DEPENDENT: 'D',
}

export const PHILHEALTH_MEMBERSHIP_VALUE = {
  MEMBER: 'Member',
  DEPENDENT: 'Dependent',
}

export const philhealthMembershipMapping: Record<string, string> = {
  [PHILHEALTH_MEMBERSHIP_CODE.MEMBER]: PHILHEALTH_MEMBERSHIP_VALUE.MEMBER,
  [PHILHEALTH_MEMBERSHIP_CODE.DEPENDENT]: PHILHEALTH_MEMBERSHIP_VALUE.DEPENDENT,
}

export const DISCOUNT_PROFILE = {
  SENIOR: 'Senior',
  PWD: 'PWD',
}

export const DISCHARGE_INSTRUCTION_MODE = {
  Patient: 'T',
}

export const DISCHARGE_INSTRUCTION_MESSAGES = {
  NO_DISCHARGE_INSTRUCTIONS: 'No prior discharge instructions found',
  NO_PENDING: 'No discharge instructions pending for your approval.',
  DISCHARGE_DATE_DISCLAIMER:
    'Disclaimer: Discharge Date will be displayed once Discharge Notice is saved in HIS.',
}

export const DISCHARGE_STATUS = {
  APPROVED: 'A',
  FOR_APPROVAL: 'F',
  FOR_REVISION: 'R',
}

export const TRANSACTION_TYPE = {
  DISCHARGE_INSTRUCTION: 'DI',
}

export const DOCTOR_STATUS_CODE = {
  ATTENDING_PHYSICIAN: 'AP',
  TO_COVER: 'TC',
}

export const PAY_VENUE = {
  INSURANCE_PHILHEALTH: 'X',
  PERSONAL_PHILHEALTH: 'H',
  PHILHEALTH_ONLY: 'W1',
  CHARITY: 'W2',
  INSURANCE_COORDINATOR: 'A',
  PATIENT_NOT_SEEN: 'N',
}

export const PF_QUESTION_OPTIONS = [
  {
    label: 'Are you an Insurance Coordinator?',
    value: PAY_VENUE.INSURANCE_COORDINATOR,
  },
  {
    label: 'Have you seen this Patient?',
    value: NO,
  },
]

export const PAY_VENUE_SCREEN_CONTEXT = {
  VIEW: 'view',
  REVIEW: 'review',
  UPDATE: 'update',
  LANDING: 'landing',
}

export const PAY_VENUE_OPTIONS = [
  { label: 'Insurance + PhilHealth', value: PAY_VENUE.INSURANCE_PHILHEALTH },
  { label: 'Personal + PhilHealth', value: PAY_VENUE.PERSONAL_PHILHEALTH },
  { label: 'PhilHealth Only', value: PAY_VENUE.PHILHEALTH_ONLY },
  { label: 'Charity', value: PAY_VENUE.CHARITY },
]

export const PF_NOTES = {
  [PAY_VENUE.INSURANCE_PHILHEALTH]:
    'Amenable to Insurance (HMO) and PhilHealth rates.',
  [PAY_VENUE.INSURANCE_PHILHEALTH]: 'Receivables: Insurance (HMO) + PhilHealth',
}

export const PAY_VENUE_SPIELS: ProfessionalFeeSpielMap = {
  [PAY_VENUE.INSURANCE_PHILHEALTH]: [
    {
      condition: ({ amount }: ProfessionalFeeSpielParams) => amount === 0,
      spiel: [
        'Amenable to Insurance (HMO) and PhilHealth rates.',
        'Receivables: Insurance (HMO) + PhilHealth',
      ],
    },
    {
      condition: ({ isSenior, addVAT, amount }: ProfessionalFeeSpielParams) =>
        !isSenior && !!addVAT && amount > 0,
      spiel: [
        'Insurance (HMO) and PhilHealth coverage applies.',
        'Only the excess amount of ₱{amount} (+ VAT) will be collected from your patient.',
        'Receivables: Insurance (HMO) + PhilHealth + ₱{amount} (+ VAT)',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
    {
      condition: ({ isSenior, addVAT, amount }: ProfessionalFeeSpielParams) =>
        !isSenior && !addVAT && amount > 0,
      spiel: [
        'Insurance (HMO) and PhilHealth coverage applies.',
        'Only the excess amount of ₱{amount} will be collected from your patient.',
        'Receivables: Insurance (HMO) + PhilHealth + ₱{amount}',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
    {
      condition: ({ isSenior, amount }: ProfessionalFeeSpielParams) =>
        isSenior && amount > 0,
      spiel: [
        'Insurance (HMO) and PhilHealth coverage applies.',
        'Only the excess amount of ₱{amount} will be collected from your patient.',
        'Receivables: Insurance (HMO) + PhilHealth + ₱{amount}',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
  ],
  [PAY_VENUE.PERSONAL_PHILHEALTH]: [
    {
      condition: ({ amount }: ProfessionalFeeSpielParams) => amount === 0,
      spiel: ['Amenable to PhilHealth rates.', 'Receivable: PhilHealth'],
    },
    {
      condition: ({ isSenior, addVAT, amount }: ProfessionalFeeSpielParams) =>
        !isSenior && !!addVAT && amount > 0,
      spiel: [
        'Total amount of ₱{amount} (+ VAT) will be collected from your patient.',
        'Receivables: ₱{amount} (+ VAT) + PhilHealth',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
    {
      condition: ({ isSenior, addVAT, amount }: ProfessionalFeeSpielParams) =>
        !isSenior && !addVAT && amount > 0,
      spiel: [
        'Total amount of ₱{amount} will be collected from your patient.',
        'Receivables: ₱{amount} + PhilHealth',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
    {
      condition: ({ isSenior, amount }: ProfessionalFeeSpielParams) =>
        isSenior && amount > 0,
      spiel: [
        'Total amount of ₱{amount} will be collected from your patient.',
        'Receivables: ₱{amount} + PhilHealth',
        'Please note that actual receivable amount may vary after final computations from Accounting.',
      ],
    },
  ],
  [PAY_VENUE.PHILHEALTH_ONLY]: [
    {
      condition: () => true,
      spiel: ['Amenable to PhilHealth rates.', 'Receivable: PhilHealth'],
    },
  ],
  [PAY_VENUE.CHARITY]: [
    {
      // For view mode (non-modify/submit)
      condition: ({ screen }: ProfessionalFeeSpielParams) =>
        [PAY_VENUE_SCREEN_CONTEXT.UPDATE].includes(screen || ''),
      spiel: [
        'Thank you for your generosity, Dok! ❤️',
        'We truly appreciate your kindness and heartfelt service!',
      ],
    },
    {
      // For modify or submit screens
      condition: ({ screen }: ProfessionalFeeSpielParams) =>
        [
          PAY_VENUE_SCREEN_CONTEXT.REVIEW,
          PAY_VENUE_SCREEN_CONTEXT.VIEW,
        ].includes(screen || ''),
      spiel: ['Receivable: PhilHealth (if patient is a member)'],
    },
  ],
  [PAY_VENUE.INSURANCE_COORDINATOR]: [
    {
      condition: () => true,
      spiel: [
        "As an insurance coordinator you will receive a coordinator's fee.",
        'No professional fee will be collected from this patient.',
      ],
    },
  ],
  [PAY_VENUE.PATIENT_NOT_SEEN]: [
    {
      condition: () => true,
      spiel: [
        'Patient was not seen so no professional fee will be collected from this patient.',
      ],
    },
  ],
}

export const MEDICAL_ABSTRACT_STATUS = {
  FOR_APPROVAL: 'For Approval',
  APPROVED: 'Approved',
}

export const MEDICAL_ABSTRACT_STATUS_VALUE = {
  FOR_APPROVAL: 'F',
  APPROVED: 'A',
}

export const MEDICAL_ABSTRACT_STATUS_MAP: Record<string, string> = {
  [MEDICAL_ABSTRACT_STATUS.FOR_APPROVAL]:
    MEDICAL_ABSTRACT_STATUS_VALUE.FOR_APPROVAL,
  [MEDICAL_ABSTRACT_STATUS.APPROVED]: MEDICAL_ABSTRACT_STATUS_VALUE.APPROVED,
}

export const FINAL_DX_MED_CERT_STATUS = {
  FOR_APPROVAL: 'FA',
  FOR_REVISION: 'FR',
  DOKI_APPROVED: 'DA',
  RESI_APPROVED: 'RA',
  APPROVED: 'DA',
}

export const STATUS_LABELS: Record<string, string> = {
  FA: 'For Approval',
  FR: 'For Revision',
  DA: 'Approved',
  RA: 'For Approval', // RA is treated as FA
  REV: 'Revised',
  REW: 'Reworked',
}

export const getStatusFromCode = (code: string): string | null => {
  return STATUS_LABELS[code] ?? null
}

export const PATIENT_DISCHARGE_DATES = {
  ALL: 'All',
  PAST_FIFTEEN_DAYS: 'Past 15 Days',
  PAST_THIRTY_DAYS: 'Past 30 Days',
  PAST_FORTY_FIVE_DAYS: 'Past 45 Days',
  PAST_SIXTY_DAYS: 'Past 60 Days',
}

export const PATIENT_DISCHARGE_DATES_VALUE = {
  ALL: 'All',
  PAST_FIFTEEN_DAYS: '15',
  PAST_THIRTY_DAYS: '30',
  PAST_FORTY_FIVE_DAYS: '45',
  PAST_SIXTY_DAYS: '60',
} as const

export type DischargeDateFilterType =
  (typeof PATIENT_DISCHARGE_DATES_VALUE)[keyof typeof PATIENT_DISCHARGE_DATES_VALUE]

export const FINAL_DX_MED_CERT_DISCHARGE_DATE_OPTIONS: Option[] = [
  {
    label: PATIENT_DISCHARGE_DATES.ALL,
    value: PATIENT_DISCHARGE_DATES_VALUE.ALL,
  },
  {
    label: PATIENT_DISCHARGE_DATES.PAST_FIFTEEN_DAYS,
    value: PATIENT_DISCHARGE_DATES_VALUE.PAST_FIFTEEN_DAYS,
  },
  {
    label: PATIENT_DISCHARGE_DATES.PAST_THIRTY_DAYS,
    value: PATIENT_DISCHARGE_DATES_VALUE.PAST_THIRTY_DAYS,
  },
  {
    label: PATIENT_DISCHARGE_DATES.PAST_FORTY_FIVE_DAYS,
    value: PATIENT_DISCHARGE_DATES_VALUE.PAST_FORTY_FIVE_DAYS,
  },
  {
    label: PATIENT_DISCHARGE_DATES.PAST_SIXTY_DAYS,
    value: PATIENT_DISCHARGE_DATES_VALUE.PAST_SIXTY_DAYS,
  },
]

export const PATIENT_DISCHARGE_DATES_MAP: Record<string, string> = {
  [PATIENT_DISCHARGE_DATES_VALUE.ALL]: PATIENT_DISCHARGE_DATES.ALL,
  [PATIENT_DISCHARGE_DATES_VALUE.PAST_FIFTEEN_DAYS]:
    PATIENT_DISCHARGE_DATES.PAST_FIFTEEN_DAYS,
  [PATIENT_DISCHARGE_DATES_VALUE.PAST_THIRTY_DAYS]:
    PATIENT_DISCHARGE_DATES.PAST_THIRTY_DAYS,
  [PATIENT_DISCHARGE_DATES_VALUE.PAST_FORTY_FIVE_DAYS]:
    PATIENT_DISCHARGE_DATES.PAST_FORTY_FIVE_DAYS,
  [PATIENT_DISCHARGE_DATES_VALUE.PAST_SIXTY_DAYS]:
    PATIENT_DISCHARGE_DATES.PAST_SIXTY_DAYS,
}

export const PRINT_HEADER_FOOTER = {
  TRUE: true,
  FALSE: false,
}

export const DISCHARGE_INSTRUCTIONS_STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  HISTORY: 'History',
}

export const DISCHARGE_INSTRUCTIONS_STATUS_VALUE = {
  FOR_APPROVAL: 'F',
  APPROVED: 'A',
}

export const DISCHARGE_INSTRUCTIONS_STATUS_MAP: Record<string, string> = {
  [DISCHARGE_INSTRUCTIONS_STATUS.PENDING]:
    DISCHARGE_INSTRUCTIONS_STATUS_VALUE.FOR_APPROVAL,
  [DISCHARGE_INSTRUCTIONS_STATUS.APPROVED]:
    DISCHARGE_INSTRUCTIONS_STATUS_VALUE.APPROVED,
}

export const SEARCH_PLACEHOLDER = {
  NAME: 'Search Name',
  NAME_OR_PATIENT_NUMBER: 'Search Name or Patient Number',
  NAME_OR_ROOM_NUMBER: 'Search Name or Room Number',
  MEDICAL_ABSTRACT: 'Search Medical Abstract',
}

export const NOTIFICATION_TYPE = {
  ADMIT: 'DOKi ADMIT',
  PF_POST: 'DOKi PFPOST',
  PF: 'DOKi PF',
  DX: 'DOKi DX',
  APPROVE: 'DOKiAPPROVE',
  ER: 'DOKi ER',
  INFO: 'CHH INFO',
  PROGRESS_NOTES_APPROVAL: 'progressNotesApproval',
  ABSTRACT_APPROVAL: 'abstractApproval',
}

export const NOTIFICATION_FILTER = {
  LATEST: 'Latest',
  EARLIEST: 'Earliest',
  NEW_PATIENT: 'New Patient',
  PF_REMINDER: 'PF Reminder',
  PROGRESS_NOTES: 'Progress Notes',
  DISCHARGE: 'Discharge Instruction & Medical Abstract',
  FINAL_DX: 'Final Dx | Medical Certificate',
  ER: 'Emergency Room',
}

export const NOTIFICATION_FILTER_VALUE = {
  LATEST: 'Latest',
  EARLIEST: 'Earliest',
  NEW_PATIENT: NOTIFICATION_TYPE.ADMIT,
  PF_REMINDER: NOTIFICATION_TYPE.PF,
  PROGRESS_NOTES: NOTIFICATION_TYPE.PROGRESS_NOTES_APPROVAL,
  DISCHARGE: NOTIFICATION_TYPE.APPROVE,
  FINAL_DX: NOTIFICATION_TYPE.DX,
  ER: NOTIFICATION_TYPE.ER,
}

export const NOTIFICATION_FILTER_OPTIONS: Option[] = [
  {
    label: NOTIFICATION_FILTER.LATEST,
    value: NOTIFICATION_FILTER_VALUE.LATEST,
  },
  {
    label: NOTIFICATION_FILTER.EARLIEST,
    value: NOTIFICATION_FILTER_VALUE.EARLIEST,
  },
  {
    label: NOTIFICATION_FILTER.NEW_PATIENT,
    value: NOTIFICATION_FILTER_VALUE.NEW_PATIENT,
  },
  {
    label: NOTIFICATION_FILTER.PF_REMINDER,
    value: NOTIFICATION_FILTER_VALUE.PF_REMINDER,
  },
  {
    label: NOTIFICATION_FILTER.PROGRESS_NOTES,
    value: NOTIFICATION_FILTER_VALUE.PROGRESS_NOTES,
  },
  {
    label: NOTIFICATION_FILTER.DISCHARGE,
    value: NOTIFICATION_FILTER_VALUE.DISCHARGE,
  },
  {
    label: NOTIFICATION_FILTER.FINAL_DX,
    value: NOTIFICATION_FILTER_VALUE.FINAL_DX,
  },
  { label: NOTIFICATION_FILTER.ER, value: NOTIFICATION_FILTER_VALUE.ER },
]

export const NOTIFICATION_FILTER_MAP: Record<string, string> = {
  [NOTIFICATION_FILTER_VALUE.LATEST]: NOTIFICATION_FILTER.LATEST,
  [NOTIFICATION_FILTER_VALUE.EARLIEST]: NOTIFICATION_FILTER.EARLIEST,
  [NOTIFICATION_FILTER_VALUE.NEW_PATIENT]: NOTIFICATION_FILTER.NEW_PATIENT,
  [NOTIFICATION_FILTER_VALUE.PF_REMINDER]: NOTIFICATION_FILTER.PF_REMINDER,
  [NOTIFICATION_FILTER_VALUE.PROGRESS_NOTES]:
    NOTIFICATION_FILTER.PROGRESS_NOTES,
  [NOTIFICATION_FILTER_VALUE.DISCHARGE]: NOTIFICATION_FILTER.DISCHARGE,
  [NOTIFICATION_FILTER_VALUE.FINAL_DX]: NOTIFICATION_FILTER.FINAL_DX,
  [NOTIFICATION_FILTER_VALUE.ER]: NOTIFICATION_FILTER.ER,
}

export const NOTIFICATION_STATUS = {
  UNREAD: 2,
  READ: 3,
}

export const ERROR_HANDLING_HEADER: Record<
  string,
  { header: string; text: string }
> = {
  PDF: {
    header: 'Resource not found.',
    text: 'PDF could not be generated. Please try again later.',
  },
  REVISION_NOTE: {
    header: 'Resource not found.',
    text: 'Unable to Retrieve Medical Abstract Revision Remark. Please try again later.',
  },
}

export const DOKI_RESPONSE_MESSAGES = {
  SUCCESSFUL_EMAIL_RESET:
    'We have successfully sent the password reset link to your registered email address.',
  INVALID_RESET:
    'U-oh! Make sure to submit valid information and try again. If problem still persist, please contact the DOKi App Team at doki@chonghua.com.ph',
  INVALID_EMAIL: 'Invalid email address',
  INVALID_DR_CODE: 'Doctor Code does not exist',
}

export const PATIENT_TYPE = {
  INPATIENT: 'inpatient',
  ER_PATIENT: 'erpatient',
}

export const DX_DEPARTMENT_CUSTOM_SORT: Record<string, number> = {
  Laboratory: 0,
  Cytology: 1,
  'Pulmonary Unit': 2,
  'Endoscopy Unit': 3,
  'Cardio Unit': 4,
  'Neurophysiology Unit': 5,
  'Special Imaging': 6,
}

export const DX_DEPARTMENT_DISPLAY_NAMES: Record<string, string> = {
  Laboratory: 'Laboratory Results',
  Cytology: 'Cytology Results',
  'Pulmonary Unit': 'Pulmonary Results',
  'Endoscopy Unit': 'Endoscopy Results',
  'Cardio Unit': 'Cardiology Results',
  'Neurophysiology Unit': 'Neurophysiology Results',
  'Special Imaging': 'Special Imaging Results',
}
