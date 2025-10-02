/*
 * Created Date: July 9th 2025, 4:40:49 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 3:31:31 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { EllipsisVertical, Search } from 'lucide-react'
import { Colors } from '@/fixtures/colors'
import { DOCTOR_SIDEBAR_OPTION } from '@/fixtures/doki'
import BellIcon from '@/public/icons/bell.svg'
import bagEmptyIcon from '@/public/icons/briefcase-empty.svg'
import bagFilledIcon from '@/public/icons/briefcase-filled.svg'
import CircleQuestion from '@/public/icons/circle-question.svg'
import ClinicOutline from '@/public/icons/doki/sidebar/clinic-outline.svg'
import DashboardFilled from '@/public/icons/doki/sidebar/dashboard-filled.svg'
import DashboardOutline from '@/public/icons/doki/sidebar/dashboard-outline.svg'
import ERPatientFilled from '@/public/icons/doki/sidebar/er-patient-filled.svg'
import ERPatientOutline from '@/public/icons/doki/sidebar/er-patient-outline.svg'
import InPatientFilled from '@/public/icons/doki/sidebar/inpatient-filled.svg'
import InPatientOutline from '@/public/icons/doki/sidebar/inpatient-outline.svg'
import AlertIcon from '@/public/icons/sidebar/alert.svg'
import AlertIconFilled from '@/public/icons/sidebar/alert-filled.svg'
import BookIcon from '@/public/icons/sidebar/book.svg'
import BookIconFilled from '@/public/icons/sidebar/book-filled.svg'
import RecordsIcon from '@/public/icons/sidebar/circle-user.svg'
import UserIcon from '@/public/icons/sidebar/circle-user.svg'
import RecordsIconFilled from '@/public/icons/sidebar/circle-user-filled.svg'
import UserFilledIcon from '@/public/icons/sidebar/circle-user-filled.svg'
import HomeIcon from '@/public/icons/sidebar/home.svg'
import HomeIconFilled from '@/public/icons/sidebar/home-filled.svg'
import IdHeartIcon from '@/public/icons/sidebar/id-heart.svg'
import IdHeartFilledIcon from '@/public/icons/sidebar/id-heart-filled.svg'
import LifeLineIcon from '@/public/icons/sidebar/lifeline.svg'
import LifeLineFilledIcon from '@/public/icons/sidebar/lifeline-filled.svg'
import PaperIcon from '@/public/icons/sidebar/paper.svg'
import PaperIconFilled from '@/public/icons/sidebar/paper-filled.svg'
import PillIcon from '@/public/icons/sidebar/pill.svg'
import PillFilledIcon from '@/public/icons/sidebar/pill-filled.svg'
import PointerIcon from '@/public/icons/sidebar/pointer-finger.svg'
import PointerIconFilled from '@/public/icons/sidebar/pointer-finger-filled.svg'
import { ADMIN_SIDEBAR_OPTION, SIDEBAR_OPTION } from '@/utils/fixtures'

export const getIcon = (
  label: string,
  isSelected: boolean,
): ReactNode | undefined => {
  switch (label) {
    case SIDEBAR_OPTION.HOME:
    case ADMIN_SIDEBAR_OPTION.HOME:
      return <Image src={isSelected ? HomeIconFilled : HomeIcon} alt="" />
    case SIDEBAR_OPTION.SELF_SERVICE:
      return <Image src={isSelected ? PointerIconFilled : PointerIcon} alt="" />
    case SIDEBAR_OPTION.RECORDS:
      return <Image src={isSelected ? RecordsIconFilled : RecordsIcon} alt="" />
    case SIDEBAR_OPTION.TRANSACTIONS:
    case DOCTOR_SIDEBAR_OPTION.PROGRESS_NOTES_HISTORY:
    case DOCTOR_SIDEBAR_OPTION.FINAL_DX_MED_CERT:
    case DOCTOR_SIDEBAR_OPTION.MEDICAL_ABSTRACT:
    case DOCTOR_SIDEBAR_OPTION.DISCHARGE_INSTRUCTION:
    case DOCTOR_SIDEBAR_OPTION.CASE_RATES:
    case DOCTOR_SIDEBAR_OPTION.NEWSFEED:
      return <Image src={isSelected ? PaperIconFilled : PaperIcon} alt="" />
    case SIDEBAR_OPTION.NOTIFICATION:
      return <Image src={isSelected ? AlertIconFilled : AlertIcon} alt="" />
    case SIDEBAR_OPTION.DIRECTORY:
      return <Image src={isSelected ? BookIconFilled : BookIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.USERS:
      return <Image src={isSelected ? UserFilledIcon : UserIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.DIAGNOSTICS_AND_PROCEDURES:
      return <Image src={isSelected ? bagFilledIcon : bagEmptyIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.DIAGNOSTIC_BOOKING:
      return <Image src={isSelected ? bagFilledIcon : bagEmptyIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.PHARMACY_ORDERS:
      return <Image src={isSelected ? PillFilledIcon : PillIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.MEDICAL_RECORDS:
      return <Image src={isSelected ? IdHeartFilledIcon : IdHeartIcon} alt="" />
    case ADMIN_SIDEBAR_OPTION.DTR_ADMISSION:
      return (
        <Image src={isSelected ? LifeLineFilledIcon : LifeLineIcon} alt="" />
      )
    case DOCTOR_SIDEBAR_OPTION.DASHBOARD:
      return (
        <Image src={isSelected ? DashboardFilled : DashboardOutline} alt="" />
      )
    case DOCTOR_SIDEBAR_OPTION.IN_PATIENTS:
      return (
        <Image src={isSelected ? InPatientFilled : InPatientOutline} alt="" />
      )
    case DOCTOR_SIDEBAR_OPTION.ER_PATIENTS:
      return (
        <Image src={isSelected ? ERPatientFilled : ERPatientOutline} alt="" />
      )
    case DOCTOR_SIDEBAR_OPTION.CLINIC:
      return <Image src={ClinicOutline} alt="" />
    case DOCTOR_SIDEBAR_OPTION.MORE:
      return <EllipsisVertical color={Colors.grey500} />
    case DOCTOR_SIDEBAR_OPTION.NOTIFICATION_CENTER:
      return <Image src={BellIcon} alt="" />
    case DOCTOR_SIDEBAR_OPTION.PHIC_SEARCH:
      return <Search color={Colors.grey500} />
    case DOCTOR_SIDEBAR_OPTION.HELP:
      return <Image src={CircleQuestion} alt="" />
    default:
      return undefined
  }
}
