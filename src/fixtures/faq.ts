/*
 * Created Date: February 8th 2025, 11:04:26 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: September 1st 2025, 11:46:34 am
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

export const FAQ_CATEGORY = {
  BILLING: 'Billing',
  ADMITTING: 'Admitting',
  ENDOSCOPY_UNIT: 'Endoscopy Unit',
  AESTHETIC_CENTER: 'Aesthetic Center',
  ART_CLUB: 'Art Club',
  WELLNESS_CENTER: 'Wellness Center',
  REHABILITATION_MEDICINE: 'Rehabilitation Medicine',
  IMAGING_SERVICES: 'Imaging Services',
  NEUROPHYSIOLOGY: 'Neurophysiology',
  NUCLEAR_MEDICINE: 'Nuclear Medicine',
  RADIATION_ONCOLOGY: 'Radiation Oncology',
  EXECUTIVE_HEALTH_UNIT: 'Executive Health Unit',
  LABATORY: 'Laboratory',
  OUTPATIENT: 'Out-Patient Services',
  ART_GALLERY: 'Art Gallery',
  CARDIAC_REHABILITATION: 'Cardiac Rehabilitation',
  CENTER_FOR_SLEEP_DISORDERS: 'Center for Sleep Disorders',
}

export const FAQ_CATEGORY_TABS: string[] = [
  FAQ_CATEGORY.ADMITTING,
  FAQ_CATEGORY.BILLING,
  FAQ_CATEGORY.ENDOSCOPY_UNIT,
  FAQ_CATEGORY.AESTHETIC_CENTER,
  FAQ_CATEGORY.REHABILITATION_MEDICINE,
  FAQ_CATEGORY.IMAGING_SERVICES,
  FAQ_CATEGORY.CARDIAC_REHABILITATION,
  FAQ_CATEGORY.CENTER_FOR_SLEEP_DISORDERS,
  FAQ_CATEGORY.EXECUTIVE_HEALTH_UNIT,
  FAQ_CATEGORY.LABATORY,
]

export const getSectionTitle = (sectionName: string): string => {
  switch (sectionName) {
    case FAQ_CATEGORY.IMAGING_SERVICES:
      return `${FAQ_CATEGORY.IMAGING_SERVICES} - Radiology`
    case FAQ_CATEGORY.ADMITTING:
      return `${FAQ_CATEGORY.ADMITTING} Section`
    case FAQ_CATEGORY.BILLING:
      return `${FAQ_CATEGORY.BILLING} Section`
    case FAQ_CATEGORY.ENDOSCOPY_UNIT:
      return `${FAQ_CATEGORY.ENDOSCOPY_UNIT}`
    case FAQ_CATEGORY.AESTHETIC_CENTER:
      return `${FAQ_CATEGORY.AESTHETIC_CENTER}`
    case FAQ_CATEGORY.ART_CLUB:
      return `${FAQ_CATEGORY.ART_CLUB}`
    case FAQ_CATEGORY.REHABILITATION_MEDICINE:
      return `${FAQ_CATEGORY.REHABILITATION_MEDICINE}`
    case FAQ_CATEGORY.EXECUTIVE_HEALTH_UNIT:
      return `${FAQ_CATEGORY.EXECUTIVE_HEALTH_UNIT}`
    case FAQ_CATEGORY.LABATORY:
      return `${FAQ_CATEGORY.LABATORY}`
    case FAQ_CATEGORY.OUTPATIENT:
      return `${FAQ_CATEGORY.OUTPATIENT}`
    case FAQ_CATEGORY.CARDIAC_REHABILITATION:
      return `${FAQ_CATEGORY.CARDIAC_REHABILITATION}`
    case FAQ_CATEGORY.CENTER_FOR_SLEEP_DISORDERS:
      return `${FAQ_CATEGORY.CENTER_FOR_SLEEP_DISORDERS}`
    default:
      return sectionName
  }
}
