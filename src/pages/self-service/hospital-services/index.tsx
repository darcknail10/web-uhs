/*
 * Created Date: January 17th 2025, 9:57:37 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 17th 2025, 1:56:23 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import SelfServiceCard from '@/components/ui/card/SelfServiceCard'
import InPatientIcon from '@/public/icons/self-service/in-patient.svg'
import MedicalRecordIcon from '@/public/icons/self-service/medical-record.svg'
import CardIcon from '@/public/icons/self-service/payment-card.svg'
import PharmacyIcon from '@/public/icons/self-service/pill.svg'
import PulseIcon from '@/public/images/medical-records/pulse.svg'
import { APPOINTMENT_CATEGORY, PAGE_URL } from '@/utils/fixtures'

// Data is for demo only
const HospitalServicesPage: FC = () => {
  const router: NextRouter = useRouter()
  const services = [
    {
      title: APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES,
      description:
        'Accurate diagnostics and procedures for better health outcomes.',
      path: PAGE_URL.DIAGNOSTICS_AND_PROCEDURES,
      icon: InPatientIcon,
    },
    {
      title: 'DTR Admission',
      description: 'Enjoy a smooth and seamless hospital admission process.',
      path: PAGE_URL.DTR_ADMISSION,
      icon: PulseIcon,
    },
    {
      title: 'Pharmacy Orders',
      description: 'Shop prescription and over-the-counter medications.',
      path: PAGE_URL.PHARMACY_ORDERS,
      icon: PharmacyIcon,
    },
    {
      title: 'Medical Records',
      description:
        'Access your medical records securely and conveniently online.',
      path: PAGE_URL.HOSPITAL_SERVICES_MEDICAL_RECORDS,
      icon: MedicalRecordIcon,
    },
    {
      title: 'Online Payment',
      description:
        'Pay for medical services securely with our online payment system.',
      path: PAGE_URL.ONLINE_PAYMENT,
      icon: CardIcon,
    },
  ]

  const navigateTo = (path: string) => (): void => {
    router.push(path)
  }

  const handleBackAction = () => {
    router.replace(`${PAGE_URL.SELF_SERVICE}`)
  }

  return (
    <ContentContainer
      title="Hospital Services"
      className="content-container"
      hasTitleButton={false}
      contentClassName="px-6 pt-4 pb-9 gap-3"
      onCustomBackClick={handleBackAction}>
      <div className="h6-regular text-grey-500">
        Experience world-class care at our hospital, always ready for you.
      </div>
      <div className="grid grid-cols-2 gap-3">
        {services.map((item, index: number) => (
          <SelfServiceCard
            key={`${index}${item.title}`}
            onClick={navigateTo(item.path)}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </ContentContainer>
  )
}

export default HospitalServicesPage
