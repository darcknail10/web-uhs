/*
 * Created Date: December 10th 2024, 2:58:15 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 30th 2025, 12:11:18 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { MAINTENANCE_MODE_ENV } from '@/utils/fixtures'

export const constants = {
  API_LIVE: 'https://api.chonghua.com.ph',
  API_DIRECT:
    <string>process.env.NEXT_PUBLIC_API_URL ||
    'https://prod-uhspdfgen-api.chonghua.com.ph',
  API_URL:
    <string>process.env.NEXT_PUBLIC_API_URL ||
    'https://prod-pxiuhs-api.chonghua.com.ph/uhspxi/api/pxi',
  AUTH_API_URL:
    <string>process.env.NEXT_PUBLIC_AUTH_API_URL ||
    'https://prod-auth-api.chonghua.com.ph/uhsauth/api/auth',
  DOKI_API_URL:
    <string>process.env.NEXT_PUBLIC_DOKI_URL ||
    'https://prod-doki-api.chonghua.com.ph/uhsdoki/api',
  DOKI_NOTIF_URL:
    <string>process.env.NEXT_PUBLIC_DOKI_URL ||
    'https://sdg-pn-api.chonghua.com.ph/api/v1/notification',
  API_NOTIF_URL:
    <string>process.env.NEXT_PUBLIC_NOTIF_API_URL ||
    'https://prod-uhsnotif-api.chonghua.com.ph/',
  API_NOTIF_HUB:
    <string>process.env.NEXT_PUBLIC_API_NOTIF_HUB ||
    'https://prod-uhsnotif-api.chonghua.com.ph/notificationHub',
  API_RECORDS_URL:
    <string>process.env.NEXT_PUBLIC_NOTIF_API_URL ||
    'https://dev-api02.chonghua.com.ph', // TODO: https://api.chonghua.com.ph during next release
  API_TIMEOUT: parseInt(<string>process.env.NEXT_PUBLIC_API_TIMEOUT ?? 10000),
  NEXT_JS_API_BASE_URL: 'http://localhost:3000',
  FD_CACHE_URL:
    <string>process.env.NEXT_PUBLIC_FD_CACHE_URL ||
    'https://dev-chiassets.chonghua.com.ph/uhspublic',
  RESEND_OTP_TIMER: 180,
  MODE: 'P',
  MAINTENANCE_MODE_FLAG: MAINTENANCE_MODE_ENV.PROD,
}

export const endpoints = {
  LOGIN: '/public/login',
  REFRESH: '/public/refresh',
  LOGOUT: '/public/revoke',
  CHANGE_PASSWORD: '/user/password-update',
  VERIFY_ACCOUNT: '/public/recovery',
  REGISTRATION: '/public/register',
  USER_PROFILE: '/accountdetails',
  UPDATE_USER_CONTACT: '/user/contact-update',
  UPDATE_USER_CONTACT_VALIDATE_OTP: '/user/contact-update/validate-otp',
  UPDATE_USER_CONTACT_RESET_OTP: '/user/reset-otp',
  POLICY_AGREEMENT: '/user/policy-agreement',
  UPLOAD_PROFILE_IMAGE: '/UploadFile/uploadprofilepic',
  VALIDATE_REGISTER_OTP: '/public/register/validate-otp',
  GENERATE_RECOVERY_OTP: '/public/recovery/generate-otp',
  VALIDATE_RECOVERY_OTP: '/public/recovery/validate-otp',
  RESET_PASSWORD: '/reset-password',
  RESET_OTP: '/public/reset-otp',
  SITE_TYPE: '/sitetype',
  SITE: '/site',
  SERVICE_REQUEST: '/servicerequest',
  ROOMS: '/rooms',
  ROOM_PICTURES: '/rooms/pictures',
  HMO_LIST: '/HMO/list',
  HMO_LIST_SEARCH_BY_NAME: '/HMO/list/searchbyname',
  HMO_LIST_DOCTORS: '/HMO/list/searchdoctorsbyhmo',
  DOCTORS_DIRECTORY: 'doctor/doctorsdirectory',
  DOCTOR_PROFILE: '/doctor/profile',
  DOCTOR_HMOS: '/HMO/list/searchhmobydoctors',
  DEPARTMENT: '/department',
  DEPARTMENT_SERVICES: '/department/services',
  SPECIALIZATION_LIST: '/doctor/Specialization',
  FAQ: '/faq',
  FAQ_DETAILS: '/faq/details',
  GET_USER_ROLE: '/cms/user-management/roles',
  ADMIN_ADD_USER: '/cms/user-management/users/register',
  ADMIN_UPDATE_USER: '/cms/user-management/users/update',
  ADMIN_USERS: '/cms/user-management/users',
  RESULT_DIAGNOSTICS_DEPARTMENT: '/Department/results',
  RESULT_DIAGNOSTICS_LAB_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsLabbyPatientID',
  RESULT_DIAGNOSTICS_NEUROPHY_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsNeurobyPatientID',
  RESULT_DIAGNOSTICS_PULMONARY_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsPulmobyPatientID',
  RESULT_DIAGNOSTICS_ENDOSCOPY_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsEndobyPatientID',
  RESULT_DIAGNOSTICS_CYTOLOGY_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsPathbyPatientNo',
  RESULT_DIAGNOSTICS_CARDIO_RESULTS:
    'gw/tabulated/ResultsGenericPXI/getResultsCardiobyPatientID',
  RESULT_DIAGNOSTICS_CARDIO_MEDMALL_RESULTS:
    '/gw/pxiwildcard1/pxi/results/cardioMedmall',
  RESULT_DIAGNOSTICS_RADIO_RESULTS:
    '/gw/tabulated/ResultsGenericPXI/getResultsRadiobyPatientID',
  RESULT_DIAGNOSTICS_RADIO_MEDMALL_RESULTS:
    '/gw/pxiwildcard1/pxi/results/radiologyMedmall',
  USER: '/user',
  ALL_APPROVED_DISCHARGE: '/medical-records/all-approved-dischargeinstruction',
  ALL_MEDICAL_ABSTRACT: '/medical-records/all-approved-medicalabstract',
  NOTIFICATION: '/api/Notification/user',
  PHARMACY_LIST: '/cms/pharmacy-orders',
  PHARMACY_ORDER_DETAIL: '/cms/pharmacy-orders/order-detail',
  PHARMACY_UPDATE_DETAILS: '/cms/pharmacy-orders/update',
  PHARMACY_RECOMPUTE_ORDER_SUMMARY:
    '/cms/pharmacy-orders/recompute-order-summary',
  PHARMACY_VIEW_FILES: '/cms/pharmacy-orders/preview-prescription',
  PHARMACY_REQUEST_DETAILS: '/pharmarequest/details',
  PHARMACY_ORDERS: '/Pharmacy/orders',
  ALL_SOA: '/soa/accounts',
  DTR_ADMISSION_LISTS: '/cms/dtr-requests',
  DTR_ADMISSION_DETAIL: '/cms/dtr-requests/request-details',
  DTR_ADMISSION_UPDATE_DETAILS: '/cms/dtr-requests/update',
  HOSPITAL_DTR_ADMISSION_INSERT: '/hospital/dtr-admission-request/insert',
  HOSPITAL_DTR_ADMISSION_PATIENT_DATA:
    '/hospital/dtr-admission-request/GetPatientData',
  DTR_REQUEST_DETAILS: '/dtrrequest/details',
  DOWNLOAD_SOA: '/gw/pdf/pxi/',
  MEDICAL_CERTIFICATE_BY_ACCOUNT:
    '/medical-records/all-approved-medcerts-byaccountno',
  MEDICAL_ABSTRACT_BY_ACCOUNT:
    '/medical-records/all-approved-medicalabstract-byaccountno',
  MEDICAL_DISCHARGE_INSTRUCTION:
    '/medical-records/all-approved-dischargeinstruction-byaccountno',
  MEDCERT_PDF: '/gw/doki/medcert/pdf',
  MEDABSTRACT_PDF: '/gw/doki/medicalabstract/pdf',
  DISCHARGE_PDF: '/gw/DischargeInstruction/pdf',
  CHEM_TABULAR_PDF: '/gw/tabulated/ChemTabulatedPXI/PrintChemTabulatedReport',
  NOMINATE_USERNAME: '/user/nominate-username',
  PHARMACY_PRODUCTS: '/pharmacy/products',
  PHARMACY_BAG: '/pharmacy/bag',
  PHARMACY_CHECKOUT: '/pharmacy/check-out',
  PHARMACY_CHECKOUT_SUBMIT: '/pharmacy/check-out/submit',
  DIAGNOSTIC_CHECKOUT_SUBMIT: '/Diagnostics/check-out/submit',
  DIAGNOSTIC_CHECKOUT_SUBMIT_V2: '/Diagnostics/v2/check-out/submit',
  ONLINE_PAYMENT: '/OnlinePayment',
  GET_ALL_MED_RECORDS: '/medical-records/all-admissions',
  GET_MEDICAL_INSTRUCTION_BY_ACCOUNTNO:
    '/medical-records/all-approved-dischargeinstruction-byaccountno',
  CARDIOLOGY_RESULT_PDF: '/gw/pdf/pxi/cardiology/pdf',
  CARDIOLOGY_RESULT_PDF_CPACS: '/gw/pdf/pxi/cpacs-cardiology/pdf',
  RADIOLOGY_RESULTS_PDF_NEW_MEDMALL: '/gw/pdf/pxi/special-imaging/pdf',
  DIAGNOSTIC_ORDERS_LIST: '/cms/diagnostic-orders',
  DIAGNOSTIC_ORDERS_DETAIL: '/cms/diagnostic-orders/order-detail',
  DIAGNOSTIC_CHARGE_SLIP: '/cms/diagnostic-orders/charge-slip',
  DIAGNOSTIC_UPDATE_DETAIL: '/cms/diagnostic-orders/update',
  GET_DIAGNOSTIC_PATIENTS: 'cms/diagnostic-booking/patients',
  DIAGNOSTIC_RECOMPUTE_ORDER_SUMMARY:
    '/cms/diagnostic-orders/recompute-order-summary',
  GET_DIAGNOSTIC_ORDERS: '/Diagnostics/orders',
  GET_DIAGNOSTIC_ORDERS_NEW: '/Diagnostics/ordersnew',
  DIAGNOSTIC_DEPARTMENTS: '/Department/diagnostics',
  DIAGNOSTIC_SERVICE_DETAILS: 'Department/services',
  PHARMACY_ORDERS_FILTERS: '/cms/filters/pharmacy-orders',
  DTR_ADMISSION_REQUESTS_FILTERS: '/cms/filters/dtr-requests',
  DIAGNOSTIC_ORDERS_FILTERS: '/cms/filters/diagnostic-requests',
  DIAGNOSTIC_SERVICE_BAG: 'Diagnostics/bag',
  DIAGNOSTIC_SERVICE_BAG_DX: 'Diagnostics/bag/dx',
  DIAGNOSTICS_ADD_PROCEDURE: '/Diagnostics/procedures',
  TIME_SLOTS: '/timeslot',
  DIAGNOSTIC_AVAILABLE_DATES: '/dateslot',
  DIAGNOSTIC_AVAILABLE_TIMESLOTS: 'timeslot/with-appointment',
  ALL_HISTORIAL_ACCT_NUMBERS: '/medical-records/all-accountno',
  MEDICAL_RECORDS_TYPE: 'MedicalRecordRequest/record-type',
  MEDICAL_RECORDS_REQUEST_SUBMIT: 'MedicalRecordRequest/submit',
  ADMIN_DIAGNOSTIC_BOOKING_SUBMIT: 'cms/diagnostic-booking/submit',
  DIAGNOSTIC_ADMIN_BOOKING_RECOMPUTE_SUMMARY:
    '/cms/diagnostic-orders/summary-total',
  DIAGNOSTIC_PROCEDUTE_DELETE: '/diagnostics/orders',
  DIAGNOSTIC_REFERENCE_DETAILS: 'diagnostics/ordersnew',
  DIAGNOSTIC_REFERENCE_DETAILS_V2: 'diagnostics/V2/ordersnew',
  MEDICAL_RECORDS_LIST: '/cms/medical-records',
  MEDICAL_RECORDS_REQUEST_DETAILS: 'MedicalRecordRequest/details',
  MEDICAL_RECORDS_FILTERS: '/cms/filters/medrec-requests',
  READ_NOTIFICATION: 'api/Notification/markAsRead',
  MEDICAL_RECORDS_ORDER_DETAIL: '/cms/medical-records/order-detail',
  MEDICAL_RECORDS_UPDATE_DETAILS: '/cms/medical-records/update',
  MEDICAL_RECORDS_ALL_COMPLETED_RECORDS:
    '/MedicalRecordRequest/completed-records',
  MEDICAL_RECORDS_ALL_COMPLETED_RECORDS_BY_ACCOUNT:
    '/MedicalRecordRequest/completed-records-by-account',
  MEDICAL_RECORDS_COMPLETED_ORDERS_PDF: '/UploadFile/getfilewithtoken',
  MEDICAL_RECORDS_UPLOAD_ATTACHMENT_SINGLE: '/cms/medical-records/upload',
  MEDICAL_RECORDS_UPLOAD_DELETE: '/cms/medical-records/delete',
  GET_ROLE_OPTIONS: '/user/role-options',
  SAVE_USER_NOTIFICATION_PREFERENCES: '/user/save-settings',
  USER_NOTIFICATION_PREFERENCES: 'user/user-settings',
  ACCOUNT_PROFILE_DETAILS: '/AccountDetails',
  CASE_RATES: '/PhilHealthCaseRates',
}

export const HOME_PAGE_LABEL = 'Home'

export const PH_COUNTRY_CODE = '+63'
