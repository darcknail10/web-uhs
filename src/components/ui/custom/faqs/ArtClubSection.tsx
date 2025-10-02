/*
 * Created Date: February 11th 2025, 2:57:15 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: February 11th 2025, 3:26:40 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'
import FaqTableBox from '@/components/layouts/faqs/FaqTableBox'
import FaqTableContainer from '@/components/layouts/faqs/FaqTableContainer'

const ArtClubSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <FaqTableContainer>
            <FaqTableBox>
              <p>Branch</p>
              <p>Mandaue</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Contact #</p>
              <p>8880</p>
              <p>0968 - 859 - 0751</p>
              <p>chhm_artclub@chonghua.com.ph</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Operation Hours</p>
              <div>
                <p>Mon - Fri</p>
                <p>8:00 AM - 5:00 PM</p>
              </div>
            </FaqTableBox>
            <FaqTableBox>
              <p>Location</p>
              <p>8F Medical Arts Bldg Room 802</p>
            </FaqTableBox>
          </FaqTableContainer>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Services Offered',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>Free HIV Rapid Test</li>
          <li>Free HCV Rapid Test</li>
          <li>Free Syphilis Rapid Test</li>
          <li>Free Condoms and Lubricants</li>
          <li>Free Anti-retroviral medicines to all People living with HIV.</li>
          <li>Free Opportunistic infections (OIs) medications</li>
          <li>Free Hepatitis B medication.</li>
          <li>
            Free Anti-retroviral medicines for Post Exposure Prophylaxis
            (Occupational Injury only).
          </li>
          <li>
            Offers OHAT (Outpatient HIV/AIDS Treatment Package by Philhealth)
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Affiliated Doctors',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>Dr. Elfleda Hernandez</li>
          <li>Dr. Arlene Macabaya</li>
          <li>Dr. Christina Tan</li>
          <li>Dr. Evelyn Alesna</li>
          <li>Dr. Faith Villanueva</li>
          <li>Dr. Chatie Olasiman</li>
          <li>Dr. Mitzi Maria Chua</li>
          <li>Dr. Merrill Van Yu</li>
          <li>Dr. Bryan Albert Lim</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Doctors Clinic Schedule',
    content: (
      <FaqContainer>
        <FaqTableContainer>
          <FaqTableBox>
            <p>Dr. Elfleda Hernandez</p>
            <p>CHH Mandaue: MWF 10am to 1pm; Room 807</p>
            <p>Velez: Mon to Fri 2pm to 4pm; Room 411</p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Arlene Macabaya</p>
            <p>
              Chong Hua Medical Mall: Monday - Saturday, 1PM - 3PM, Room 1020 A
            </p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Christina Tan</p>
            <p>
              Chong Hua Medical Mall: Monday - Saturday, 1PM - 3PM, Room 1020A
            </p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Evelyn Alesna</p>
            <p>CHH Mandaue: Tue 2pm, by appointment only, Room #802</p>
            <p>Chong Hua Medical Mall: Mon to Fri 10am to 12nn; Room #1004</p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Faith Villanueva</p>
            <p>
              Chong Hua Medical Mall: Mon - Fri 10AM to 4PM SAT 11AM - 2PM, Room
              604
            </p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Chatie Olasiman</p>
            <p>CHH Mandaue Mandaue: Saturday 1pm; Room #641</p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Mitzi Maria Chua</p>
            <p>CHH Mandaue: MWF 2pm to 5pm; Room #605</p>
            <p>
              Chong Hua Medical Mall: Mon to Sat 10am to 12nn, Tue & Sat 2pm to
              5pm, Room 706B
            </p>
          </FaqTableBox>
          <FaqTableBox>
            <p>Dr. Bryan Albert Lim</p>
            <p>
              Chong Hua Medical Mall: Mon, Wed and Fri 4:30PM - 7:00PM, Room
              1022
            </p>
            <p>CHHM Mandaue: Tuesday and Thursday 2PM - 4PM, Room 729</p>
          </FaqTableBox>
        </FaqTableContainer>
      </FaqContainer>
    ),
  },
  {
    topic: 'Scheduling',
    content: (
      <FaqContainer>
        <p>
          To ensure and maintain privacy and confidentiality, We encourage
          everyone to set an appointment.
        </p>
      </FaqContainer>
    ),
  },
  {
    topic: 'Requirements',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>For new patients:</p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>Confirmatory result (SACCL or RHIVDA)</li>
            <li>Latest laboratory results</li>
            <li>
              Referral letter from an infectious Disease Specialist. Kindly
              refer to the list of doctors above (#2).
            </li>
          </ul>
          <p>
            If you wish to transfer to our treatment hub, Please bring the
            following:
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              HTS Client Referral Form/Referral letter from your previous
              treatment hub
            </li>
            <li>Confirmatory result (SACCL or RHIVDA)</li>
            <li>Latest laboratory results</li>
            <li>Photocopy of your Regimen Booklet</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
]

export default ArtClubSection
