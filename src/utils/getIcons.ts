/*
 * Created Date: January 3rd 2025, 11:10:19 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 1st 2025, 12:33:26 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import CHHLogo from '@/public/icons/chh-logo-main.svg'
import AnesthesiaIcon from '@/public/icons/services/anesthesia.svg'
import CancerCenterIcon from '@/public/icons/services/cancer.svg'
import EmergencyIcon from '@/public/icons/services/emergency-acute-care.svg'
import EndoscopyIcon from '@/public/icons/services/endoscopy.svg'
import ExecutiveIcon from '@/public/icons/services/executive-health.svg'
import EyeInstituteIcon from '@/public/icons/services/eye-institute.svg'
import FamilyMedicineIcon from '@/public/icons/services/family-medicine.svg'
import HeartInstituteIcon from '@/public/icons/services/heart-institute.svg'
import InternalMedicineIcon from '@/public/icons/services/internal-medicine.svg'
import LaboratoryServicesIcon from '@/public/icons/services/laboratory-services.svg'
import NeurophysiologyIcon from '@/public/icons/services/neurophysiology.svg'
import NursingIcon from '@/public/icons/services/nursing.svg'
import NutritionIcon from '@/public/icons/services/nutrition.svg'
import OBGYNIcon from '@/public/icons/services/obgyn.svg'
import OpthalmologyIcon from '@/public/icons/services/ophthalmology.svg'
import OrthopedicsIcon from '@/public/icons/services/orthopedics.svg'
import PathologyIcon from '@/public/icons/services/pathology.svg'
import PediatricsIcon from '@/public/icons/services/pediatrics.svg'
import PharmacyIcon from '@/public/icons/services/pharmacy.svg'
import RadiologyIcon from '@/public/icons/services/radiology.svg'
import RenalUnitIcon from '@/public/icons/services/renal-unit.svg'
import SleepIcon from '@/public/icons/services/sleep-disorder.svg'
import SurgeryIcon from '@/public/icons/services/surgery.svg'
import WellnessIcon from '@/public/icons/services/wellness.svg'
import CardiologyIcon from '@/public/images/diagnostics-result/cardiology-icon.svg'
import CytologyIcon from '@/public/images/diagnostics-result/cytology-icon.svg'
import DiagnosticsEndoscopyIcon from '@/public/images/diagnostics-result/endoscopy-icon.svg'
import LaboratoryIcon from '@/public/images/diagnostics-result/laboratory-icon.svg'
import Neurophysiology from '@/public/images/diagnostics-result/neurophysiology-icon.svg'
import PulmonaryIcon from '@/public/images/diagnostics-result/pulmonary-icon.svg'
import SpecialImagingIcon from '@/public/images/diagnostics-result/special-imaging-icon.svg'
import LetterOfAuthorizationIcon from '@/public/images/letter-of-authorization-icon.svg'
import OTCCardIcon from '@/public/images/otc-cash.svg'
import PaymentCardIcon from '@/public/images/payment-card-icon.svg'
import {
  DIAGNOSTICS_RESULT,
  DOCTOR_DEPARTMENT,
  MODE_OF_PAYMENT,
  SERVICE,
} from '@/utils/fixtures'

export const getCardIcon = (serviceTitle: string) => {
  switch (serviceTitle) {
    case SERVICE.LABORATORY_SERVICES:
      return LaboratoryServicesIcon
    case SERVICE.RADIOLOGY:
    case DOCTOR_DEPARTMENT.RADIOLOGY:
      return RadiologyIcon
    case SERVICE.EYE_INSTITUTE:
      return EyeInstituteIcon
    case SERVICE.HEART_INSTITUTE:
      return HeartInstituteIcon
    case SERVICE.CANCER_CENTER:
      return CancerCenterIcon
    case SERVICE.NEUROPHYSIOLOGY:
      return NeurophysiologyIcon
    case SERVICE.RENAL_UNIT:
      return RenalUnitIcon
    case SERVICE.EMERGENCY_ACUTE_CARE:
      return EmergencyIcon
    case SERVICE.EXECUTIVE_HEALTH_UNIT:
      return ExecutiveIcon
    case SERVICE.CENTER_FOR_SLEEP_DISORDER:
      return SleepIcon
    case SERVICE.FOOD_AND_NUTRITION_SERVICES:
      return NutritionIcon
    case SERVICE.NURSING_SERVICES:
      return NursingIcon
    case SERVICE.PHARMACY:
      return PharmacyIcon
    case SERVICE.WELLNESS_CENTER:
      return WellnessIcon
    case SERVICE.ENDOSCOPY_SERVICES:
      return EndoscopyIcon
    case DOCTOR_DEPARTMENT.INTERNAL_MEDICINE:
      return InternalMedicineIcon
    case DOCTOR_DEPARTMENT.FAMILY_MEDICINE:
    case DOCTOR_DEPARTMENT.FAMILY_AND_COMMUNITY_MEDICINE:
      return FamilyMedicineIcon
    case DOCTOR_DEPARTMENT.OPTHALMOLOGY:
      return OpthalmologyIcon
    case DOCTOR_DEPARTMENT.ORTHOPEDICS:
      return OrthopedicsIcon
    case DOCTOR_DEPARTMENT.PATHOLOGY:
      return PathologyIcon
    case DOCTOR_DEPARTMENT.PEDIATRICS:
      return PediatricsIcon
    case DOCTOR_DEPARTMENT.OBSTETRICS_AND_GYNECOLOGY:
    case DOCTOR_DEPARTMENT.OBSTETRICS:
    case DOCTOR_DEPARTMENT.GYNECOLOGY:
      return OBGYNIcon
    case DOCTOR_DEPARTMENT.SURGERY:
    case DOCTOR_DEPARTMENT.ADULT_SURGERY:
    case DOCTOR_DEPARTMENT.PEDIATRIC_SURGERY:
      return SurgeryIcon
    case DOCTOR_DEPARTMENT.ANESTHESIA:
    case DOCTOR_DEPARTMENT.ANESTHESIOLOGY:
      return AnesthesiaIcon
    case DIAGNOSTICS_RESULT.LABORATORY:
      return LaboratoryIcon
    case DIAGNOSTICS_RESULT.PULMUNARY:
      return PulmonaryIcon
    case DIAGNOSTICS_RESULT.ENDOSCOPY:
      return DiagnosticsEndoscopyIcon
    case DIAGNOSTICS_RESULT.CARDIOLOGY:
      return CardiologyIcon
    case DIAGNOSTICS_RESULT.NEUROPHYSIOLOGY:
      return Neurophysiology
    case DIAGNOSTICS_RESULT.SPECIAL_IMAGING:
      return SpecialImagingIcon
    case DIAGNOSTICS_RESULT.CYTOLOGY:
      return CytologyIcon
    default:
      return CHHLogo
  }
}

export const getPaymentMethodIcon = (paymentMethod: string): StaticImport => {
  if (paymentMethod === MODE_OF_PAYMENT.OTC) {
    return OTCCardIcon
  }

  if (paymentMethod === MODE_OF_PAYMENT.LOA) {
    return LetterOfAuthorizationIcon
  }

  return PaymentCardIcon
}
