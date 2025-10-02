/*
 * Created Date: December 10th 2024, 2:58:15 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: September 11th 2025, 6:19:38 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { Colors } from '@/fixtures/colors'

export const MAX_SERVICE_COUNT_DISPLAY_PROMPT = 19
export const MAX_SERVICE_COUNT = 20
export const HOME_PAGE_LABEL = 'Home'
export const UHS_SESSION = 'chhUhsSession'
export const ACTIVE = 1
export const INACTIVE = 0
export const UNVERIFIED = 'unverified'
export const NULL_STRING = ['NULL', 'null']
export const ALL_DEFAULT_VALUES = ['All', 'ALL', 'all']
export const ALL_SITE_VALUE = 0
export const MAINTENANCE_MODE = 'maintenanceMode'
export const YES = 'Y'
export const NO = 'N'
export const LAST_ACTIVE_TIME = 'lastActiveTime'

export const API_MODE = {
  AUTH: 'auth',
  BASE: 'base',
  DOKI: 'doki',
  DIRECT: 'direct',
  LIVE: 'live',
  NOTIFICATION: 'notification',
  AUTH_BEARER: 'withbearer',
  RECORDS: 'records',
  DEFAULT: '',
}

export const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

export const DATETIME_FORMAT = {
  MONTH_DAY_YEAR: 'MM-dd-yyyy',
  MONTHDAYYEAR: 'MMddyyyy',
  YEAR_DAY_MONTH: 'yyyy-dd-MM',
  YEAR_MONTH_DATE: 'yyyy-MM-dd',
  MONTHNAME_DAY_YEAR: 'MMMM d, y',
  MONTHNAME_DAY_YEAR_TIME: 'MMMM d, y (h:m a)',
  SHORTMONTHNAME_DAY_YEAR_TIME: 'MMM dd, yyyy h:m a',
  SHORTMONTHNAME_DATE_YEAR_HH_MM: 'MMM dd, yyyy hh:mm a',
  SHORTMONTHNAME_DATE_YEAR_HH_MM_SS: 'MMM dd, yyyy hh:mm:ss',
  SHORTMONTHNAME: 'MMM dd, yyyy',
  SHORTMONTHNAME_DAY_YEAR: 'MMM dd, yyyy',
  FULLMONTHNAME_DATE_YEAR_HH_MM: 'MMMM dd, yyyy hh:mm a',
  FULLMONTHNAME_DATE_YEAR: 'MMMM dd, yyyy',
  ISO: "yyyy-MM-dd'T'HH:mm:ss'Z'",
  HOUR_12: 'h:mm a',
  HOUR_12_WITH_LEADING_ZERO: 'hh:mm a',
  MONTH_DAY_YEAR_SLASHES: 'MM/dd/yyyy',
  MONTH_DAY_YEAR_TIME_SLASHES: 'MM/dd/yyyy HH:mm:ss',
}

export const CHH_HOSPITAL = {
  CEBU: 'Chong Hua Hospital Cebu',
  MANDAUE: 'Chong Hua Hospital Mandaue',
}

export const hospitalBranch: Record<string, string> = {
  ['C']: CHH_HOSPITAL.CEBU,
  ['M']: CHH_HOSPITAL.MANDAUE,
}

export const SERVICE_TYPE = {
  OUTPATIENT: 'outpatient',
  INPATIENT: 'inpatient',
}

export const CATEGORY = {
  SERVICE: 'service',
  SPECIALIZATION: 'specialization',
  HMO: 'hmo',
  CONSULTATION: 'consultation',
  SCHEDULE: 'schedule',
}

export const SERVICE_CATEGORY = {
  OUTPATIENT: { label: 'Outpatient', value: SERVICE_TYPE.OUTPATIENT },
  INPATIENT: { label: 'Inpatient', value: SERVICE_TYPE.INPATIENT },
}

export const SERVICE = {
  LABORATORY_SERVICES: 'Laboratory Services',
  RADIOLOGY: 'Radiology',
  EYE_INSTITUTE: 'Eye Institute',
  HEART_INSTITUTE: 'Heart Institute',
  CANCER_CENTER: 'Cancer Center',
  NEUROPHYSIOLOGY: 'Neurophysiology',
  RENAL_UNIT: 'Renal Unit',
  EMERGENCY_ACUTE_CARE: 'Emergency/Acute Care',
  EXECUTIVE_HEALTH_UNIT: 'Executive Health Unit',
  CENTER_FOR_SLEEP_DISORDER: 'Center for Sleep Disorder',
  FOOD_AND_NUTRITION_SERVICES: 'Food and Nutrition Services',
  NURSING_SERVICES: 'Nursing Services',
  PHARMACY: 'Pharmacy',
  WELLNESS_CENTER: 'Wellness Center',
  ENDOSCOPY_SERVICES: 'Endoscopy Services',
}

export const DIAGNOSTICS_RESULT = {
  LABORATORY: 'Laboratory',
  PULMUNARY: 'Pulmonary',
  ENDOSCOPY: 'Endoscopy',
  CARDIOLOGY: 'Cardiology',
  NEUROPHYSIOLOGY: 'Neurophysiology',
  SPECIAL_IMAGING: 'Special Imaging',
  CYTOLOGY: 'Cytology',
}

export const SEARCH_KEYWORD = {
  LABORATORY_SERVICES: SERVICE.LABORATORY_SERVICES.toLowerCase() + ' cbc',
  RADIOLOGY: SERVICE.RADIOLOGY.toLowerCase() + ' cbc',
  EYE_INSTITUTE: SERVICE.EYE_INSTITUTE.toLowerCase() + ' cbc',
  HEART_INSTITUTE: SERVICE.HEART_INSTITUTE.toLowerCase() + ' cbc',
  CANCER_CENTER: SERVICE.CANCER_CENTER.toLowerCase() + ' cbc',
  NEUROPHYSIOLOGY: SERVICE.NEUROPHYSIOLOGY.toLowerCase() + ' cbc',
  RENAL_UNIT: SERVICE.RENAL_UNIT.toLowerCase() + ' cbc',
  EMERGENCY_ACUTE_CARE: SERVICE.EMERGENCY_ACUTE_CARE.toLowerCase() + ' cbc',
  EXECUTIVE_HEALTH_UNIT: SERVICE.EXECUTIVE_HEALTH_UNIT.toLowerCase() + ' cbc',
  CENTER_FOR_SLEEP_DISORDER:
    SERVICE.CENTER_FOR_SLEEP_DISORDER.toLowerCase() + ' cbc',
  FOOD_AND_NUTRITION_SERVICES:
    SERVICE.FOOD_AND_NUTRITION_SERVICES.toLowerCase() + ' cbc',
  NURSING_SERVICES: SERVICE.NURSING_SERVICES.toLowerCase() + ' cbc',
  PHARMACY: SERVICE.PHARMACY.toLowerCase() + ' cbc',
  WELLNESS_CENTER: SERVICE.WELLNESS_CENTER.toLowerCase() + ' cbc',
  ENDOSCOPY_SERVICES: SERVICE.ENDOSCOPY_SERVICES.toLowerCase() + ' cbc',
}

export const DOCTOR_DEPARTMENT = {
  INTERNAL_MEDICINE: 'Internal Medicine',
  FAMILY_MEDICINE: 'FAMILY MEDICINE',
  FAMILY_AND_COMMUNITY_MEDICINE: 'Family and Community Medicine',
  OPTHALMOLOGY: 'OPTHALMOLOGY',
  ORTHOPEDICS: 'Orthopedics',
  PATHOLOGY: 'Pathology',
  PEDIATRICS: 'Pediatrics',
  OBSTETRICS_AND_GYNECOLOGY: 'Obstetrics and Gynecology',
  OBSTETRICS: 'Obstetrics',
  GYNECOLOGY: 'Gynecology',
  SURGERY: 'Surgery',
  ADULT_SURGERY: 'SURGERY - ADULT',
  PEDIATRIC_SURGERY: 'SURGERY - PEDIA',
  RADIOLOGY: 'Radiology',
  ANESTHESIA: 'ANESTHESIA',
  ANESTHESIOLOGY: 'Anesthesiology',
}

export const HOSPITAL_SERVICE_LIST = [
  {
    title: SERVICE.LABORATORY_SERVICES,
    description:
      'The Clinical Laboratory is manned by expert professionals responsible for ensuring the highest diagnostic quality and efficacy that aid in the diagnosis and management of our patients.',
  },
  { title: SERVICE.RENAL_UNIT },
  { title: SERVICE.RADIOLOGY },
  { title: SERVICE.EMERGENCY_ACUTE_CARE },
  { title: SERVICE.HEART_INSTITUTE },
  { title: SERVICE.CANCER_CENTER },
  { title: SERVICE.EXECUTIVE_HEALTH_UNIT },
  { title: SERVICE.CENTER_FOR_SLEEP_DISORDER },
  { title: SERVICE.EYE_INSTITUTE },
  { title: SERVICE.FOOD_AND_NUTRITION_SERVICES },
  { title: SERVICE.NEUROPHYSIOLOGY },
  { title: SERVICE.NURSING_SERVICES },
  { title: SERVICE.PHARMACY },
  { title: SERVICE.WELLNESS_CENTER },
  { title: SERVICE.ENDOSCOPY_SERVICES },
]

export const GENDER = { MALE: 'M', FEMALE: 'F' }

export const GENDER_OPTIONS: Option[] = [
  { value: GENDER.MALE, label: 'Male' },
  { value: GENDER.FEMALE, label: 'Female' },
]

export const ROLE = { ADMIN: 'Admin', DOCTOR: 'Doctor', USER: 'U' }

export const ONLINE_STATUS = { ONLINE: 'Online', OFFLINE: 'Offline' }

export const CHAT_MESSAGE_SENDER_TYPE = { USER: 'user', AGENT: 'agent' }

export const BOOLEAN_STRING = { TRUE: 'true', FALSE: 'false' }

export const MODE_OF_PAYMENT = {
  ALL: 'ALL',
  DEBIT: 'Debit',
  CREDIT: 'Credit',
  GCASH: 'GCash',
  MAYA: 'Maya',
  CASH: 'Cash',
  LOA: 'Letter Of Authorization',
  OTC: 'Over The Counter',
  ONLINE: 'Online Payment',
  ONLINE_METHOD: 'Debit/Credit card/GCash',
}

export const MODE_OF_PAYMENT_OPTIONS = [
  { value: MODE_OF_PAYMENT.DEBIT, label: 'Debit Card' },
  { value: MODE_OF_PAYMENT.CREDIT, label: 'Credit Card' },
  { value: MODE_OF_PAYMENT.GCASH, label: 'GCash' },
  { value: MODE_OF_PAYMENT.MAYA, label: 'Maya' },
]

export const MODE_OF_PAYMENT_OPTIONS_CLUSTER = [
  { value: MODE_OF_PAYMENT.ALL, label: MODE_OF_PAYMENT.ONLINE_METHOD },
]

export enum DxPaymentMethod {
  OTC = 0,
  LOA = 1,
  OTA = 2,
}

/* Profile Tab */
export const PROFILE_TABS = {
  DETAILS: { value: 'details', label: 'My Details' },
  APPOINTMENTS: { value: 'appointments', label: 'My Appointment List' },
  DOCTORS: { value: 'doctors', label: 'My Doctors' },
  MEDICAL_HISTORY: { value: 'medicalHistory', label: 'My Medical History' },
}

export const COLOR_CODE = {
  CHONG_HUA_GREEN: '#265329',
  ERROR_500: '#F04438',
  SUCCESS_200: '#4ade80',
  ORANGE: '#F2994A',
}

export const VERIFY_OTP_TYPE = { MOBILE: 'mobile', EMAIL: 'email' }

export const PAGE_URL = {
  MAINTENANCE: '/maintenance',
  HOME: '/',
  DIAGNOSTICS: '/diagnostics-and-services',
  DIAGNOSTICS_AND_SERVICES_DETAILS: '/diagnostics-and-services/details',
  DOCTORS: '/doctors',
  HMOS: '/hmos',
  ROOMS: '/rooms',
  LOGIN: '/login',
  REGISTER: '/register',
  ACCOUNT_DETAILS: '/account-details',
  ACCOUNT_RECOVERY: '/account-recovery',
  VERIFY_OTP: '/verify-otp',
  CHANGE_EMAIL: '/change-email',
  CHANGE_MOBILE: '/change-mobile',
  CHANGE_PASSWORD: '/change-password',
  RESET_PASSWORD_LINK: '/reset-password',
  EXPIRED_RESET_PASSWORD_LINK: '/reset-password/expired',
  TERMS_AND_CONDITIONS: '/terms-and-conditions',
  TRANSACTIONS: '/transactions',
  SELF_SERVICE: '/self-service',
  RECORDS: '/records',
  NOTIFICATIONS: '/notifications',
  FAQS: '/faqs',
  PROFILE: '/profile',
  MEDICAL_RECORDS: '/records/medical-records',
  MEDICAL_RECORDS_DOWNLOADS: '/records/medical-records/downloads',
  E_SOA_DOWNLOADS: '/records/esoa/downloads',
  E_SOA_PAYMENTS: '/records/esoa/payments',
  E_SOA_DETAILS: '/records/esoa/payments/details',
  E_SOA: '/records/esoa',
  HOSPITAL_SERVICES: '/self-service/hospital-services',
  ONLINE_PAYMENT: '/self-service/hospital-services/online-payment',
  DIAGNOSTICS_AND_PROCEDURES:
    '/self-service/hospital-services/diagnostics-and-procedures',
  OUTPATIENT_DIAGNOSTICS:
    '/self-service/hospital-services/diagnostics-and-procedures/outpatient-diagnostics',
  DTR_ADMISSION: '/self-service/hospital-services/dtr-admission',
  BOOK_SERVICE: '/self-service/book-service',
  PHARMACY_ORDERS: '/self-service/hospital-services/pharmacy-orders',
  HOSPITAL_SERVICES_MEDICAL_RECORDS:
    '/self-service/hospital-services/medical-records',
  DTR_TRANSACTIONS: '/transactions/dtr-admission',
  MY_PHARMACY_BAG: '/self-service/hospital-services/pharmacy-orders/my-bag',
  TRACK_PHARMACY_ORDER:
    '/self-service/hospital-services/pharmacy-orders/track-order',
  NOMINATE_USERNAME: '/nominate-username',
  TRANSACTION_PHARMACY_ORDER: '/transactions/pharmacy-order',
  TRANSACTION_DTR_ADMISSION: '/transactions/dtr-admission',
  TRANSACTION_MEDICAL_RECORDS: '/transactions/medical-records',
  TRANSACTION_DIAGNOSTICS_AND_PROCEDURES:
    '/transactions/diagnostics-and-procedures',
  MY_PHARMACY_BAG_CHECKOUT:
    '/self-service/hospital-services/pharmacy-orders/my-bag/checkout',
  MY_OUTPATIENT_DIAGNOSTICS_BAG_CHECKOUT:
    '/self-service/hospital-services/diagnostics-and-procedures/outpatient-diagnostics/my-bag/checkout',
  MY_OUTPATIENT_DIAGNOSTICS_BAG:
    '/self-service/hospital-services/diagnostics-and-procedures/outpatient-diagnostics/my-bag',
  MY_OUTPATIENT_DIAGNOSTICS_DETAILS:
    '/self-service/hospital-services/diagnostics-and-procedures/outpatient-diagnostics/details',
  TRANSACTION_CONFIRMATION_DETAILS: '/self-service/transaction-confirmation',
  TRANSACTION_CONFIRMATION_REQUEST:
    '/self-service/transaction-confirmation/request',
  DELETE_PROFILE: '/delete-profile',
}

export const HOME_PAGE = {
  ADMIN: '/admin',
  DOCTOR: '/doctor-portal',
}

export const ADMIN_PAGE_URL = {
  HOME: HOME_PAGE.ADMIN,
  USERS: `${HOME_PAGE.ADMIN}/users`,
  DIAGNOSTICS_AND_PROCEDURES: `${HOME_PAGE.ADMIN}/diagnostics-and-procedures`,
  DIAGNOSTICS_BOOKING: `${HOME_PAGE.ADMIN}/diagnostics-booking`,
  PHARMACY_ORDERS: `${HOME_PAGE.ADMIN}/pharmacy-orders`,
  MEDICAL_RECORDS: `${HOME_PAGE.ADMIN}/medical-records`,
  DTR_ADMISSION: `${HOME_PAGE.ADMIN}/dtr-admission`,
  NOTIFICATIONS: `${HOME_PAGE.ADMIN}/notifications`,
  CREATE_USER: `${HOME_PAGE.ADMIN}/users/create-user`,
  ACCOUNT_DETAILS: `${HOME_PAGE.ADMIN}/account-details`,
  VERIFY_OTP: `${HOME_PAGE.ADMIN}/verify-otp`,
  CHANGE_EMAIL: `${HOME_PAGE.ADMIN}/change-email`,
  CHANGE_MOBILE: `${HOME_PAGE.ADMIN}/change-mobile`,
  CHANGE_PASSWORD: `${HOME_PAGE.ADMIN}/change-password`,
}

export const SIDEBAR_OPTION = {
  HOME: 'Home',
  SELF_SERVICE: 'Self-Service',
  RECORDS: 'Records',
  TRANSACTIONS: 'Transactions',
  NOTIFICATION: 'Notification',
  DIRECTORY: `Directory/FAQ's`,
}

export const SIDEBAR_MENU_OPTIONS = [
  { label: SIDEBAR_OPTION.HOME, path: PAGE_URL.HOME },
  { label: SIDEBAR_OPTION.SELF_SERVICE, path: PAGE_URL.SELF_SERVICE },
  { label: SIDEBAR_OPTION.RECORDS, path: PAGE_URL.RECORDS },
  { label: SIDEBAR_OPTION.TRANSACTIONS, path: PAGE_URL.TRANSACTIONS },
  { label: SIDEBAR_OPTION.NOTIFICATION, path: PAGE_URL.NOTIFICATIONS },
  { label: SIDEBAR_OPTION.DIRECTORY, path: PAGE_URL.FAQS },
]

export const ADMIN_SIDEBAR_OPTION = {
  HOME: 'Home',
  USERS: 'Users',
  DIAGNOSTICS_AND_PROCEDURES: 'Diagnostics and Procedures',
  DIAGNOSTIC_BOOKING: 'Admin Diagnostics Booking',
  PHARMACY_ORDERS: 'Pharmacy Orders',
  MEDICAL_RECORDS: 'Medical Records',
  DTR_ADMISSION: 'DTR Admission',
}

export const ADMIN_SIDEBAR_MENU_OPTIONS = [
  { label: ADMIN_SIDEBAR_OPTION.HOME, path: ADMIN_PAGE_URL.HOME },
  { label: ADMIN_SIDEBAR_OPTION.USERS, path: ADMIN_PAGE_URL.USERS },
  {
    label: ADMIN_SIDEBAR_OPTION.DIAGNOSTICS_AND_PROCEDURES,
    path: ADMIN_PAGE_URL.DIAGNOSTICS_AND_PROCEDURES,
  },
  {
    label: ADMIN_SIDEBAR_OPTION.DIAGNOSTIC_BOOKING,
    path: ADMIN_PAGE_URL.DIAGNOSTICS_BOOKING,
  },
  {
    label: ADMIN_SIDEBAR_OPTION.PHARMACY_ORDERS,
    path: ADMIN_PAGE_URL.PHARMACY_ORDERS,
  },
  {
    label: ADMIN_SIDEBAR_OPTION.MEDICAL_RECORDS,
    path: ADMIN_PAGE_URL.MEDICAL_RECORDS,
  },
  {
    label: ADMIN_SIDEBAR_OPTION.DTR_ADMISSION,
    path: ADMIN_PAGE_URL.DTR_ADMISSION,
  },
]

export const MAX_LENGTH = {
  FIRST_NAME: 70,
  MIDDLE_NAME: 30,
  LAST_NAME: 30,
  SUFFIX: 10,
  MOBILE_NUMBER: 10,
  EMAIL_ADDRESS: 100,
  USERNAME: 30,
  PASSWORD: 100,
  DEPARTMENT: 100,
  DOCTOR: 100,
  SERVICES: 100,
  PATIENT_NAME: 100,
  SITE: 20,
  DOCTOR_CODE: 10,
}

export const MIN_LENGTH = { USERNAME: 10, PASSWORD: 8, DOCTOR_CODE: 7 }

export const STEPPER_IMAGE_WIDTH = 725

export const USER_MENU = {
  MAIN: 'main',
  SETTINGS: 'settings',
  NOTIFICATION: 'notification',
  PRIVACY_POLICY: 'privacy_policy',
}

export const DIRECTORY_LIST = {
  DIAGNOSTICS: 'Diagnostics and Services',
  DOCTORS: 'Our Doctors',
  HMOS: 'Accredited HMOs & Insurance',
  ROOMS: 'Our Rooms',
}

export const BRANCH = {
  ALL: 'All',
  CEBU: 'Cebu',
  MANDAUE: 'Mandaue',
  MEDICAL_MALL: 'Medical Mall',
  MEDICAL_MALL_Z: 'Medical Mall Z',
}

export const BRANCH_CODES = {
  ALL: '',
  CEBU: 'C',
  MANDAUE: 'M',
}

export const PATIENT_STATUS = {
  ALL: 'All',
  INPATIENT: 'Inpatient',
  OUTPATIENT: 'Outpatient',
  EMERGENCY_ROOM: 'Emergency Room',
  EXECUTIVE_HEALTH_UNIT: 'Executive Health Unit',
}

export const PATIENT_STATUS_VALUE = {
  [PATIENT_STATUS.ALL]: PATIENT_STATUS.ALL,
  [PATIENT_STATUS.INPATIENT]: PATIENT_STATUS.INPATIENT,
  [PATIENT_STATUS.OUTPATIENT]: PATIENT_STATUS.OUTPATIENT,
  [PATIENT_STATUS.EMERGENCY_ROOM]: 'ER',
  [PATIENT_STATUS.EXECUTIVE_HEALTH_UNIT]: 'ECU',
}

export const PATIENT_STATUS_LIST = [
  PATIENT_STATUS.ALL,
  PATIENT_STATUS.INPATIENT,
  PATIENT_STATUS.OUTPATIENT,
  PATIENT_STATUS.EMERGENCY_ROOM,
  PATIENT_STATUS.EXECUTIVE_HEALTH_UNIT,
]

export const BRANCH_LIST = [BRANCH.ALL, BRANCH.CEBU, BRANCH.MANDAUE]

export const BRANCH_LIST_ID = {
  [BRANCH.ALL]: 0,
  [BRANCH.CEBU]: 1,
  [BRANCH.MANDAUE]: 2,
  [BRANCH.MEDICAL_MALL]: 3,
}

export const BRANCH_LIST_CODES = [
  BRANCH_CODES.ALL,
  BRANCH_CODES.CEBU,
  BRANCH_CODES.MANDAUE,
]

export const RECORD_BRANCH_LIST = [
  BRANCH.CEBU,
  BRANCH.MANDAUE,
  BRANCH.MEDICAL_MALL,
]

export const HOME_BRANCH_LIST = [
  BRANCH.ALL,
  BRANCH.CEBU,
  BRANCH.MANDAUE,
  BRANCH.MEDICAL_MALL,
]

export const BRANCH_WITH_ROOMS = [BRANCH.ALL, BRANCH.CEBU, BRANCH.MANDAUE]

export const APPOINTMENT_CATEGORY = {
  DTR: 'DTR (Direct to Room) Admission',
  DIAGNOSTICS_AND_PROCEDURES: 'Diagnostics and Procedures',
  PHARMACY_ORDER: 'Pharmacy Orders',
  MEDICAL_RECORDS: 'Medical Records',
}

export const APPOINTMENT_TAB = {
  HOSPITAL: 'Hospital',
  MEDICAL_MALL: 'Medical Mall',
}

export const APPOINTMENT_TAB_LIST = [
  APPOINTMENT_TAB.HOSPITAL,
  APPOINTMENT_TAB.MEDICAL_MALL,
]

export const APPOINTMENT_STATUS = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  RESCHEDULED: 'Rescheduled',
  PENDING_CONFIRMATION: 'Pending (Pending Confirmation)',
  PENDING_CONFIRMATION_WITHOUT_PARENTHESIS: 'Pending Confirmation',
  PENDING_PAYMENT: 'Pending Payment',
  APPROVED_PENDING_PAYMENT: 'Approved (Pending Payment)',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  ORDER_SUBMITTED: 'Order Submitted',
  ORDER_READY_FOR_PICKUP: 'Order Ready For Pick-up',
  ORDER_COMPLETED: 'Order Completed',
  ORDER_CANCELLED: 'Order Cancelled',
  ORDER_PROCESSING: 'Order Processing',
  RESERVED: 'Reserved',
  APPROVED: 'Approved',
  DISAPPROVED: 'Disapproved',
  PAYMENT_SUCCESS: 'Payment Success',
  PAYMENT_FAILED: 'Payment Failed',
}

export const ACTIVE_APPOINTMENT_STATUS = [
  APPOINTMENT_STATUS.PENDING,
  APPOINTMENT_STATUS.RESCHEDULED,
  APPOINTMENT_STATUS.PENDING_CONFIRMATION,
  APPOINTMENT_STATUS.PENDING_PAYMENT,
]

export const HISTORY_APPOINTMENT_STATUS = [
  APPOINTMENT_STATUS.COMPLETED,
  APPOINTMENT_STATUS.CANCELLED,
]

export const BADGE_STATUS_COLOR = {
  ORANGE: Colors.warning500,
  YELLOW: Colors.yellow,
  TEAL: '#52c1a8',
  GRAY: Colors.grey200,
  BLUE: Colors.info500,
  BLACK: Colors.black,
}

export const ERROR_MESSAGE = {
  INCORRECT_CREDENTIALS: 'The username or password is incorrect',
}

export const STATUS_CODE = { OK: 200 }

export const emptyDoctorInfo = {
  name: '',
  specialization: '',
  subSpecialization: '',
  clinics: [],
}

export const notifTypes = {
  ALL: 'ALL',
  REMINDER: 'REMINDERS',
  ANNOUNCEMENT: 'ANNOUNCEMENT',
}

export const NOTIF_TYPE_LIST = [
  notifTypes.ALL,
  notifTypes.REMINDER,
  notifTypes.ANNOUNCEMENT,
]

export const DIAGNOSTICS_AND_PROCEDURES: Record<ServiceKeys, string> = {
  'outpatient-diagnostics': 'Outpatient Diagnostics',
  'drive-thru-services': 'Drive-thru Services',
  'ambulatory-services': 'Ambulatory Services',
}

export const VALID_IMAGE_FILE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]

export enum PharmacyOrderStatus {
  SUBMITTED = 'submitted',
  PROCESSING = 'processing',
  READY = 'ready',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export const USER_ROLES = {
  SUPER_ADMIN: 'Super Admin',
  DTR_ADMIN: 'DTR Admin',
  PHARMA_ADMIN: 'Pharmacist Admin',
  RECORDS_ADMIN: 'Records Admin',
  DX_ADMIN: 'Diagnostics Admin',
  PATIENT: 'Patient',
  DOCTOR: 'Doctor',
}

export const CUSTOMER_TYPE = [
  { value: 'CASH-PHA', label: 'CASH-PHA' },
  { value: 'CASH-PHA-SNR', label: 'CASH-PHA-SNR' },
]

export const ORDER_FULFILLMENT_STATUS = {
  SUBMITTED: 'Order Submitted',
  PROCESSING: 'Order Processing',
  READY_FOR_PICKUP: 'Order Ready for Pickup',
  COMPLETED: 'Order Completed',
  CANCELLED: 'Order Cancelled',
}

export const DTR_FULFILLMENT_STATUS = [
  { code: 1, description: 'Pending' },
  { code: 10, description: 'Reserved' },
  { code: 11, description: 'Approved' },
  { code: 12, description: 'Disapproved' },
  { code: 13, description: 'Completed' },
]

export const NOTIFICATION_TYPES = [
  'InpatientOverdueReminder',
  'CheckupReminder',
  'ResultsAvailable',
]
const REMINDER_MESSAGE = {
  BookingApproved: 'BookingApproved',
  DTRAdmissionApproved: 'DTRAdmissionApproved',
  MedicalRecordApproved: 'MedicalRecordApproved',
  PharmacyOrderCompleted: 'PharmacyOrderCompleted',
  BookingDeclined: 'BookingDeclined',
  DTRAdmissionDeclined: 'DTRAdmissionDeclined', //to history
  MedicalRecordDeclined: 'MedicalRecordDeclined', //to history
  PharmacyOrderCancelled: 'PharmacyOrderCancelled', //to history
  InpatientOverdueReminder: 'InpatientOverdueReminder',
  DTRAdmissionPending: 'DTRAdmissionPending',
  MedicalRecordPending: 'MedicalRecordPending',
  PharmacyOrderProcessing: 'PharmacyOrderProcessing',
  RefundProcessing: 'RefundProcessing',
  PharmacyOrderReadyForPickupExactQty: 'PharmacyOrderReadyForPickupExactQty',
  PharmacyOrderReadyForPickupDifferentQty:
    'PharmacyOrderReadyForPickupDifferentQty',
  RefundReadyForPickup: 'RefundReadyForPickup',
  PharmacyOrderSubmitted: 'PharmacyOrderSubmitted',
  BookingRescheduled: 'BookingRescheduled',
  MedicalRecordProcessing: 'MedicalRecordProcessing',
  AdminSubmittedBooking: 'AdminSubmittedBooking',
  DTRAdmissionReserved: 'DTRAdmissionReserved',
}
export const REMINDER_TYPES = {
  APPROVED: [
    REMINDER_MESSAGE.BookingApproved,
    REMINDER_MESSAGE.DTRAdmissionApproved,
    REMINDER_MESSAGE.MedicalRecordApproved,
    REMINDER_MESSAGE.PharmacyOrderCompleted, //to history
  ],
  DISAPPROVED: [
    REMINDER_MESSAGE.BookingDeclined,
    REMINDER_MESSAGE.DTRAdmissionDeclined,
    REMINDER_MESSAGE.MedicalRecordDeclined,
    REMINDER_MESSAGE.PharmacyOrderCancelled,
    REMINDER_MESSAGE.InpatientOverdueReminder,
  ],
  PENDING: [
    REMINDER_MESSAGE.DTRAdmissionPending,
    REMINDER_MESSAGE.MedicalRecordPending,
    REMINDER_MESSAGE.PharmacyOrderProcessing,
    REMINDER_MESSAGE.RefundProcessing,
    REMINDER_MESSAGE.MedicalRecordProcessing,
    REMINDER_MESSAGE.AdminSubmittedBooking,
  ],
  READY: [
    REMINDER_MESSAGE.PharmacyOrderReadyForPickupExactQty,
    REMINDER_MESSAGE.PharmacyOrderReadyForPickupDifferentQty,
    REMINDER_MESSAGE.RefundReadyForPickup,
  ],
  SUBMITTED: [
    REMINDER_MESSAGE.PharmacyOrderSubmitted,
    REMINDER_MESSAGE.DTRAdmissionReserved,
  ],
  RESCHEDULED: [REMINDER_MESSAGE.BookingRescheduled],
}

export const TO_TRANSACTION_HISTORY_PAGE = [
  REMINDER_MESSAGE.PharmacyOrderCompleted,
  REMINDER_MESSAGE.BookingDeclined,
  REMINDER_MESSAGE.DTRAdmissionDeclined,
  REMINDER_MESSAGE.MedicalRecordDeclined,
  REMINDER_MESSAGE.PharmacyOrderCancelled,
]

export const emptyPharmarcyOrderInfo = {
  data: {
    requestId: '',
    patientName: '',
    mobileNo: '',
    site: '',
    status: { id: 0, status: '' },
    listOfMedicines: '',
    patientNo: '',
    requestNo: '',
    seniorCitezendOrPWDFileName: '',
    seniorCitezendOrPWDUri: '',
    orderDetails: [],
    prescriptionFiles: [],
    serviceRequestStatuses: [],
    totalAmount: '',
    cashDiscount: '',
    amountDue: '',
    vat: '',
    totalAmountDue: '',
    scpwdDiscount: 0,
    customerType: '',
    notes: '',
    posNo: '',
    scpwdId: '',
    createdAt: '',
  },
}

export const TRANSACTION_STATUSES: { [char: string]: string } = {
  Pending: '1',
  PendingConfirmation: '2',
  PendingPaymemnt: '3',
  Rescheduled: '4',
  OrderSubmitted: '5',
  OrderProcessing: '6',
  OrderReadyForPickup: '7',
  OrderCompleted: '8',
  OrderCancelled: '9',
  Reserved: '10',
  Approved: '11',
  Disapproved: '12',
  Completed: '13',
  Cancelled: '14',
}

export const emptyDTRRequestInfo = {
  data: {
    requestId: '',
    requestNo: '',
    patientName: '',
    mobileNo: '',
    site: { id: 0, site: '' },
    admissionDate: '',
    admissionTime: '',
    admissionTimeId: 0,
    admissionDiagnosis: '',
    attendingPhysician: '',
    typeOfRoom: '',
    noteToHospital: '',
    notes: '',
    status: { id: 0, status: '' },
    serviceRequestStatuses: [],
    timeSlots: [],
    roomNo: '',
    orderFiles: [],
    createdAt: '',
  },
}
export const TRANSACTION_SERVICE_TYPE = {
  PharmacyOrder: 6,
  DTRAdmission: 2,
  DiagnosticsAndProcedures: 1,
  MedicalRecords: 5,
}

export const ALLOWED_ADMIN_ROLES = [
  USER_ROLES.SUPER_ADMIN,
  USER_ROLES.DTR_ADMIN,
  USER_ROLES.PHARMA_ADMIN,
  USER_ROLES.DX_ADMIN,
  USER_ROLES.RECORDS_ADMIN,
]

export const ADMIN_ROUTES_DTR = [
  ADMIN_PAGE_URL.HOME,
  ADMIN_PAGE_URL.DTR_ADMISSION,
]

export const ADMIN_ROUTES_PHARMACIST = [
  ADMIN_PAGE_URL.HOME,
  ADMIN_PAGE_URL.PHARMACY_ORDERS,
]

export const ADMIN_ROUTES_DX = [
  ADMIN_PAGE_URL.HOME,
  ADMIN_PAGE_URL.DIAGNOSTICS_AND_PROCEDURES,
]

export const ADMIN_ROUTES_MEDICAL_RECORDS = [
  ADMIN_PAGE_URL.HOME,
  ADMIN_PAGE_URL.MEDICAL_RECORDS,
]

export const ADMIN_ROLES_TO_ROUTES = {
  [USER_ROLES.DTR_ADMIN]: ADMIN_ROUTES_DTR,
  [USER_ROLES.PHARMA_ADMIN]: ADMIN_ROUTES_PHARMACIST,
  [USER_ROLES.DX_ADMIN]: ADMIN_ROUTES_DX,
  [USER_ROLES.RECORDS_ADMIN]: ADMIN_ROUTES_MEDICAL_RECORDS,
}

export const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]
export const IMAGE_TYPES_TO_CONVERT = [
  'image/heic',
  'image/heif',
  'application/octet-stream',
]

export const LOCATION_OPTIONS = [
  {
    name: 'CHH Pharmacy - Cebu City',
    value: 'cebu',
    fullAddress:
      'Chong Hua Hospital, Don Mariano Cui Street, Fuente Osmeña Cir, Cebu City 6000',
    operatingHours: 'Open 24/7',
    contactNumber: '+632-89208159',
  },
  {
    name: 'CHH Pharmacy - Medical Mall',
    value: 'medmall',
    fullAddress:
      'Chong Hua Medical Mall, Don Julio Llorente St, Cebu City 6000',
    operatingHours: '6:00 AM - 9:00 PM',
    contactNumber: '+632-89208159',
  },
  {
    name: 'CHH Pharmacy - Mandaue',
    value: 'mandaue',
    fullAddress:
      "Chong Hua Hospital Mandaue, Mantawi Int'l Drive, Mandaue City, 6014",
    operatingHours: 'Open 24/7',
    contactNumber: '+632-89208159',
  },
]

export const GENERIC_ERROR_MESSAGE = 'An error occured'

export const addToBagMessages = {
  SUCCESS: 'Add product to bag success',
  FAILED: 'Add product to bag fail, try again later',
}

export const updateProductMessages = {
  SUCCESS: 'User bag update success',
  FAILED: 'User bag update fail, try again later',
}

export const siteMapping: { [key: string]: 'cebu' | 'mandaue' | 'medmall' } = {
  'CHH Cebu': 'cebu',
  'CHH Mandaue': 'mandaue',
  'Medical Mall': 'medmall',
  'CHH Medical Mall': 'medmall',
}

export const siteMappingFull: {
  [key in 'cebu' | 'mandaue' | 'medmall']: string
} = {
  cebu: 'Chong Hua Hospital (Cebu City)',
  mandaue: 'Chong Hua Hospital (Mandaue City)',
  medmall: 'Chong Hua Hospital (Medical Mall)',
}

export const siteMappingIndex: {
  [key in 1 | 2 | 3]: string
} = {
  1: 'Chong Hua Hospital (Cebu City)',
  2: 'Chong Hua Hospital (Mandaue City)',
  3: 'Chong Hua Hospital (Medical Mall)',
}

export const postCheckoutMessages = {
  SUCCESS: 'Pharmacy order service request submitted',
  FAILED: 'Pharmacy order service request failed, try again later',
}

export const siteOptions = [
  { label: 'Cebu', value: 'C' },
  { label: 'Mandaue', value: 'M' },
]

export const INITIATED_FROM = {
  ESOA: 'esoa',
  ONLINE_PAYMENT: 'online-payment',
  DIAGNOSTICS: 'Diagnostic',
}

export const PAYMENT_ACTIONS = {
  SUCCESS: 'success',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
}

export const ALLOWED_FILE_FORMAT = '.heic, .heif, .webp, .png, .pdf, .jpg'

export const HEIC_BRANDS = ['heic', 'heix', 'hevc', 'hevx', 'mif1']

export const INVALID_FILE_FORMAT_ERROR_MESSAGE =
  'Only accepts .pdf, .jpg/.jpeg, .png, .webp, .heic/.heif'

export const PDF_FORMAT_ONLY = '.pdf'

export const IMAGE_EXTENSIONS: FileUploadMediaExtensionType[] = [
  '.jpg',
  '.jpeg',
  '.png',
  '.heic',
  '.heif',
  '.webp',
]

export const IMAGE_MIME_TYPES: FileUploadMediaMimeType[] = [
  'image/*',
  'image/heic',
  'image/heif',
  'image/webp',
  'image/jpeg',
  'image/png',
  'image/jpg',
]

export const FILE_EXTENSIONS: FileUploadFileExtensionType[] = ['.pdf']

export const FILE_MIME_TYPES: FileUploadFileMimeType[] = ['application/pdf']

export const IMAGE_EXTENSION_MIME_MAP: Record<
  FileUploadMediaExtensionType,
  string
> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
  '.webp': 'image/webp',
}

export const FILE_EXTENSION_MIME_MAP: Record<
  FileUploadFileExtensionType,
  string
> = {
  '.pdf': 'application/pdf',
}

export const NEW_DEPARTMENT_LIST = {
  LABORATORY: 'Laboratory',
  CARDIO_UNIT: 'Cardio Unit',
  SPECIAL_IMAGING: 'Special Imaging',
  SPECIAL_IMAGING_RADIO: 'Radiology',
  NEURO_UNIT: 'Neurophysiology Unit',
  PULMUNARY_UNIT: 'Pulmonary Unit',
  ENDOSCOPY_UNIT: 'Endoscopy Unit',
  CYTOLOGY: 'Cytology',
}

export const NEW_DEPARTMENTS_ID = {
  [NEW_DEPARTMENT_LIST.LABORATORY]: 59,
  [NEW_DEPARTMENT_LIST.CARDIO_UNIT]: 42,
  [NEW_DEPARTMENT_LIST.SPECIAL_IMAGING]: 48,
  [NEW_DEPARTMENT_LIST.SPECIAL_IMAGING_RADIO]: 82,
  [NEW_DEPARTMENT_LIST.NEURO_UNIT]: 62,
  [NEW_DEPARTMENT_LIST.PULMUNARY_UNIT]: 71,
  [NEW_DEPARTMENT_LIST.ENDOSCOPY_UNIT]: 50,
  [NEW_DEPARTMENT_LIST.CYTOLOGY]: 83,
}

export const SITE = {
  [BRANCH.CEBU]: 'C',
  [BRANCH.MEDICAL_MALL]: 'MM',
  [BRANCH.MEDICAL_MALL_Z]: 'Z',
  [BRANCH.MANDAUE]: 'M',
}

export const ADMIN_DTR_STATUS = {
  PENDING: 1,
  RESERVED: 10,
  APPROVED: 11,
  DISAPPROVED: 12,
  COMPLETED: 13,
}

export const ADMIN_PHARMA_STATUS = {
  SUBMITTED: 5,
  PROCESSING: 6,
  READY_FOR_PICKUP: 7,
  COMPLETED: 8,
  CANNCELLED: 9,
}

export const DIAGNOSTIC_SERVICE_FLAG = { PACKAGE_Y: YES, PACKAGE_N: NO }

export const ADMIN_DIAGNOSTICS_STATUS = {
  PENDING: 15,
  PENDING_PAYMENT: 18,
  SUCCESS: 19,
  COMPLETED: 16,
  CANCELLED: 17,
  DISAPPROVED: 23,
  PAYMENT_FAILED: 20,
  FOR_COMPLETION: 21,
  FOR_CANCELLATION: 22,
}

export const ADMIN_MEDICAL_RECORD_STATUS = {
  PENDING: 24,
  APPROVED: 25,
  PROCESSING: 26,
  COMPLETED: 27,
  DISAPPROVED: 28,
}

export const ADD_PROCEEDURE_TO_BAG_MESSAGES = {
  SUCCESS: 'Add procedure to bag success',
  FAILED: 'Add procedure to bag failed',
}

export const PAYMENT_DESCRIPTION = {
  HOSPITAL_BILL: 'PAYMENT - HOSPITAL BILL',
}

export const DEPARTMENT_PARAMS = {
  PXI_TYPE_ID: {
    DIAGNOSTICS: 1,
  },
  PXI_ONLINE: {
    ONLINE: YES,
  },
  IS_APPOINTMENT: {
    WALKIN: 0,
    SCHEDULED: 1,
  },
  IS_PRESCRIPTION: {
    REQUIRED: YES,
  },
  CXI_ONLINE: {
    TRUE: true,
  },
}

export const ADMIN_SEARCH_PLACEHOLDER = {
  REQUEST_NO: 'Enter request #',
  PATIENT_NAME: 'Enter patient name',
  ACCOUNT_NO: 'Enter account #',
}

export enum SiteTypeId {
  ALL = 0,
  HOSPITAL = 1,
  MEDICAL_MALL = 2,
}
export const PROCEDURE_TYPE = {
  WALKIN: 'walkin',
  APPOINTMENT: 'appointment',
}

export const PROCEDURE_DISPLAY_TYPE = {
  WALKIN: 'Walk-In',
  APPOINTMENT: 'With Appointment',
}

export const DATE_TIMESLOT_PICKER_VARIANT_TYPE = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  TERTIARY: 'tertiary',
  QUATERNARY: 'quaternary',
}

export const ProcedureTransactionType = {
  WalkIn: PROCEDURE_TYPE.WALKIN,
  WithAppointment: 'withappointment',
}

export const MAINTENANCE_MODE_ENV = {
  DEV: '_CHH_MaintenanceMode_Web_Dev',
  UAT: '_CHH_MaintenanceMode_Web',
  PROD: '_CHH_MaintenanceMode_Web_Prod',
}

export const createdByOptions = [
  { label: 'Admin', value: 'Admin' },
  { label: 'Patient', value: 'Patient' },
]

export const PAGE_HEADER = {
  TRANSACTION_CONFIRMATION: 'Transaction confirmation',
  WALKIN_TRANSACTION: 'Walk-In Transaction',
  WITH_APPOINTMENT: 'With Appointment Transaction',
  TERMS_AND_CONDITIONS: 'Terms and Conditions',
}

export const MEDICAL_RECORD_OPTION = {
  CONSENT_ADMISSION_SPECIAL_PROCEDURES: '1',
  DISCHARGE_INSTRUCTION: '2',
  MEDICAL_ABSTRACT: '3',
  MEDICAL_CERTIFICATE: '4',
  OPERATIVE_RECORD: '5',
  PXI_DATA_SHEET: '6',
}

export const MEDICAL_RECORD_ALIAS = {
  CONSENT_ADMISSION_SPECIAL_PROCEDURES: 'CAP',
  DISCHARGE_INSTRUCTION: 'DI',
  MEDICAL_ABSTRACT: 'MA',
  MEDICAL_CERTIFICATE: 'MC',
  OPERATIVE_RECORD: 'OR',
  PXI_DATA_SHEET: 'PDS',
}

export const MEDICAL_RECORD_OPTIONS = [
  {
    alias: MEDICAL_RECORD_ALIAS.CONSENT_ADMISSION_SPECIAL_PROCEDURES,
    label: 'Consent for admission and/or special procedures',
    value: MEDICAL_RECORD_OPTION.CONSENT_ADMISSION_SPECIAL_PROCEDURES,
  },
  {
    alias: MEDICAL_RECORD_ALIAS.DISCHARGE_INSTRUCTION,
    label: 'Discharge Instruction',
    value: MEDICAL_RECORD_OPTION.DISCHARGE_INSTRUCTION,
  },
  {
    alias: MEDICAL_RECORD_ALIAS.MEDICAL_ABSTRACT,
    label: 'Medical Abstract',
    value: MEDICAL_RECORD_OPTION.MEDICAL_ABSTRACT,
  },
  {
    alias: MEDICAL_RECORD_ALIAS.MEDICAL_CERTIFICATE,
    label: 'Medical Certificate',
    value: MEDICAL_RECORD_OPTION.MEDICAL_CERTIFICATE,
  },
  {
    alias: MEDICAL_RECORD_ALIAS.OPERATIVE_RECORD,
    label: 'Operative Record',
    value: MEDICAL_RECORD_OPTION.OPERATIVE_RECORD,
  },
  {
    alias: MEDICAL_RECORD_ALIAS.PXI_DATA_SHEET,
    label: 'Patient Data Sheet',
    value: MEDICAL_RECORD_OPTION.PXI_DATA_SHEET,
  },
]
export const DEFAULT_PAGE_SIZE = 20

export const MEDICAL_ACRONYMS = [
  'MRI',
  'CT',
  '2D',
  '3D',
  'ECG',
  'EEG',
  'X-RAY',
  'HIV',
  'DNA',
]

export const NOTIFICATION_SERVICE_TYPES = {
  DIAGNOSTIC: 'DX',
  PHARMACY_ORDER: 'PO',
  DTR_ADMISSION: 'DTR',
  MEDICAL_RECORD: 'MR',
}

export const INFORMATION_LABEL = {
  CLINIC_LOCATION: 'Clinic Location',
  REQUESTING_DOCTOR: 'Requesting Doctor',
  APPOINTMENT_DATE: 'Appointment Date',
}

export const CHARGE_SLIP_CARD_LAYOUT = {
  CHI: 'chi',
  CXI: 'cxi',
}

export const NO_INDEX_FOUND = -1

export const APPOINTMENT_STATUS_CHECKER = {
  ALL_PENDING: 1,
  ALL_PENDING_PAYMENT: 2,
  ALL_COMPLETED: 3,
  ALL_DISAPPROVED: 4,
  ALL_CANCELLED: 5,
  ALL_PAYMENT_FAILED: 6,
  ALL_PAYMENT_SUCCESS: 7,
  HAS_PENDING: 8,
  HAS_APPROVED_PENDING_PAYMENT: 9,
  HAS_CANCELLED: 10,
  HAS_DISAPPROVED: 11,
}

export const PUSH_NOTIFICATION_TYPES = {
  PUSH_NOTIFICATION: 'isPushNotificationEnabled',
  PATIENT_STATUS_SMS_NOTIFICATION: 'isSmsNotificationEnabledForPatientStatus',
  ADMISSION_PUSH_NOTIFICATION: 'isPushNotificationForAdmissionEnabled',
  DISCHARGE_PUSH_NOTIFICATION: 'isPushNotificationForDischargeEnabled',
}

export const CASE_RATES_TAB = {
  FIRST: '1st Case',
  SECOND: '2nd Case',
}

export const CASE_RATE_MAPPING: {
  [key: string]: 'first' | 'second'
} = {
  '1st Case': 'first',
  '2nd Case': 'second',
}

export const RELATIVE_DAY_LABEL = {
  TODAY: 'Today',
  TOMORROW: 'Tomorrow',
  YESTERDAY: 'Yesterday',
}
