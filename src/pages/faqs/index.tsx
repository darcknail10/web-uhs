/*
 * Created Date: January 3rd 2025, 9:12:27 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: September 1st 2025, 11:53:13 am
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { FC, useEffect, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import FaqDetails from '@/components/layouts/faqs/FaqDetails'
import FaqsTabSelection from '@/components/layouts/faqs/FaqsTabSelection'
import AdmittingSection from '@/components/ui/custom/faqs/AdmittingSection'
import AestheticsCenterSection from '@/components/ui/custom/faqs/AestheticsCenterSection'
import ArtClubSection from '@/components/ui/custom/faqs/ArtClubSection'
import BillingSection from '@/components/ui/custom/faqs/BillingSection'
import CardiacRehabilitationSection from '@/components/ui/custom/faqs/CardiacRehabilitationSection'
import CenterForSleepDisordersSection from '@/components/ui/custom/faqs/CenterForSleepDisordersSection'
import EndoscopySection from '@/components/ui/custom/faqs/EndoscopySection'
import ExecutiveHealthUnitSection from '@/components/ui/custom/faqs/ExecutiveHealthUnitSection'
import FloatingFAQButton from '@/components/ui/custom/faqs/FloatingFAQButton'
import ImagingSection from '@/components/ui/custom/faqs/ImagingSection'
import LaboratorySection from '@/components/ui/custom/faqs/LaboratorySection'
import RehabilitationMedicineSection from '@/components/ui/custom/faqs/RehabilitationMedicineSection'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import {
  FAQ_CATEGORY,
  FAQ_CATEGORY_TABS,
  getSectionTitle,
} from '@/fixtures/faq'

const FAQsPage: FC = () => {
  const [sectionName, setSectionName] = useState<string>('')
  const [selectedTab, setSelectedTab] = useState<string>(FAQ_CATEGORY.ADMITTING)
  const [content, setContent] = useState<FaqType[]>([])

  // determine which FAQ section to render based on selectedTab
  useEffect(() => {
    setSectionName(getSectionTitle(selectedTab))

    switch (selectedTab) {
      case FAQ_CATEGORY.IMAGING_SERVICES:
        setContent([...ImagingSection])
        break
      case FAQ_CATEGORY.BILLING:
        setContent([...BillingSection])
        break
      case FAQ_CATEGORY.ADMITTING:
        setContent([...AdmittingSection])
        break
      case FAQ_CATEGORY.ENDOSCOPY_UNIT:
        setContent([...EndoscopySection])
        break
      case FAQ_CATEGORY.AESTHETIC_CENTER:
        setContent([...AestheticsCenterSection])
        break
      case FAQ_CATEGORY.ART_CLUB:
        setContent([...ArtClubSection])
        break
      case FAQ_CATEGORY.REHABILITATION_MEDICINE:
        setContent([...RehabilitationMedicineSection])
        break
      case FAQ_CATEGORY.REHABILITATION_MEDICINE:
        setContent([...RehabilitationMedicineSection])
        break
      case FAQ_CATEGORY.EXECUTIVE_HEALTH_UNIT:
        setContent([...ExecutiveHealthUnitSection])
        break
      case FAQ_CATEGORY.LABATORY:
        setContent([...LaboratorySection])
        break
      case FAQ_CATEGORY.CARDIAC_REHABILITATION:
        setContent([...CardiacRehabilitationSection])
        break
      case FAQ_CATEGORY.CENTER_FOR_SLEEP_DISORDERS:
        setContent([...CenterForSleepDisordersSection])
        break
      default:
        setContent([])
        break
    }
  }, [selectedTab])

  return (
    <ContentContainer title="Frequently Asked Questions" hasTitleButton={false}>
      <FaqsTabSelection
        tabs={FAQ_CATEGORY_TABS}
        selectedTab={selectedTab}
        onSelectTab={setSelectedTab}
      />
      {content.length > 0 ? (
        <FaqDetails sectionName={sectionName} details={content} />
      ) : (
        <NoSearchResults />
      )}
      <FloatingFAQButton />
    </ContentContainer>
  )
}

export default FAQsPage
