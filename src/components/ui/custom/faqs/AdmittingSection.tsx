/*
 * Created Date: February 10th 2025, 1:24:06 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 31st 2025, 2:11:13 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'

import BranchTable from './tables/BranchTable'

const branchInforHeader = ['Branch', 'Contact #', 'Operating Hours', 'Location']
const branchInformationData = [
  {
    branch: 'CEBU',
    contact: [
      { value: 'Local extension: 76112 and 76116' },
      { value: 'chhc_admitting_@chonghua.com.ph' },
      { value: '' },
      { value: 'CHHC DTR admitting: 0968 8627044' },
      { value: 'CHHC ER admitting: 0968 8632883' },
    ],
    hours: ['24/7'],
    location: 'Ground Floor, Building A/B',
  },
  {
    branch: 'MANDAUE',
    contact: [
      { value: 'Local extension: 82227 and 82228' },
      { value: 'm_admitting_user@chonghua.com.ph' },
      { value: '' },
      { value: 'CHHM DTR/ER admitting: 0947 8941196' },
    ],
    hours: ['24/7'],
    location: 'Upper Ground Floor',
  },
]

const AdmittingSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <BranchTable header={branchInforHeader} data={branchInformationData} />
    ),
  },

  {
    topic: '1. What information is required to reserve a hospital room?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            To reserve a hospital room, we kindly request that the patient or
            their significant other provide the following details:
          </p>
          <ul className="faq-list-ul faq-flex-nogap">
            <li>Date of admission</li>
            <li>Patient&apos;s full name (with middle name)</li>
            <li>Patient&apos;s contact details</li>
            <li>Date of birth</li>
            <li>Reason for admission</li>
            <li>Attending physician</li>
            <li>Room preference</li>
            <li>Branch preference</li>
            <li>Contact person</li>
            <li>Contact number</li>
            <li>HMO/insurance (if applicable)</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '2. How is room availability determined during admission?',
    content: (
      <FaqContainer>
        <div>
          <p>
            Room and bed assignments are primarily based on the date of
            admission. Our admitting staff carefully records these requests and
            allocates rooms accordingly, always considering both your
            preferences and medical requirements.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. Is a partial payment required upon hospital admission?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            Yes, Chong Hua Hospital requires an initial partial payment for all
            admissions. For scheduled, non-urgent admissions, this payment is
            due upon your arrival. In urgent or emergency situations, the
            partial payment will be settled once the patient&apos;s condition
            has stabilized. Our admitting staff will be pleased to provide you
            with all the necessary information regarding this.
          </p>
          <p>
            Please note that if you have a valid Letter of Authorization (LOA)
            or Letter of Guarantee (LOG) from your insurance provider, HMO, or
            an affiliated company, an initial partial payment will not be
            required. However, if an LOA/LOG is not available at the time of
            admission, a partial payment will be necessary, which may be
            refunded upon discharge.
          </p>
          <p>
            During your stay with us, you will also be asked to make progressive
            payments as your bill amount increases. For your convenience, an
            updated statement of your account can be viewed via our online
            patient portal.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '4. Can Chong Hua Hospital assist with hospital transfers?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            Absolutely. If you require an inter-hospital transfer, Chong Hua
            Hospital is here to assist in facilitating the process. Should you
            decide not to proceed with inpatient admission, we will fully
            respect your decision and help with your transfer to your preferred
            hospital.
          </p>

          <ol className="faq-list-ul faq-flex-nogap">
            <p className="font-bold underline">For inter-hospital transfers:</p>
            <div className="pl-4">
              <ul className="list-[revert] mt-2">
                <li>
                  The patient or their significant other will be advised to
                  coordinate with both the receiving hospital and Chong Hua
                  Hospital.
                </li>
                <li>
                  The patient or their significant other will also be advised to
                  have the endorsing doctor and nurse contact the ER Station for
                  the initial patient endorsement and to check for bed
                  availability.
                </li>
                <li>
                  If the patient is currently admitted to a healthcare facility
                  within Region VII, the endorsing hospital will be requested to
                  encode and process the DOH online referral.
                </li>
                <li>
                  The endorsing hospital is also responsible for coordinating
                  with the receiving hospital through a doctor-to-doctor
                  endorsement.
                </li>
                <li>
                  Additionally, the patient or their significant other will be
                  asked to contact the admitting section to discuss the
                  financial aspects of the admission.
                </li>
                <li>
                  Please note that the room category will depend on the
                  patient&apos;s current medical condition.
                </li>
              </ul>
            </div>
          </ol>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '5. Will I be informed of my assigned hospital room number before admission?',
    content: (
      <FaqContainer>
        <div>
          <p>
            Your assigned room number will be disclosed only to you and your
            significant other at the time of admission.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '6. How can I share my feedback or concerns about my hospital experience?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            Your feedback is highly valuable to us. You and your significant
            other have the right to express any concerns by completing the
            feedback forms conveniently located throughout the hospital.
            Alternatively, you may email us at:
          </p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              {'Cebu branch: '}
              <span className="text-blue-600">info_cebu@chonghua.com.ph</span>
            </li>
            <li>
              {'Mandaue branch: '}
              <span className="text-blue-600">
                info_mandaue@chonghua.com.ph
              </span>
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '7. What are the accepted modes of payment at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div>
          <p>We accept the following modes of payment for your convenience:</p>
          <ul className="faq-list-ul faq-flex-nogap">
            <ol className="list-[lower-alpha] pl-5 mt-2 space-y-1">
              <li>Cash</li>
              <li>Credit Card</li>
              <li>Debit Card</li>
              <li>HMO/Insurance coverage</li>
              <li>Bank Transfer</li>
            </ol>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '8. What are the requirements for Direct-to-Room (DTR) admission?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            For a smooth Direct-to-Room admission, please keep the following in
            mind:
          </p>

          <div className="flex flex-col gap-2 pl-4">
            <p>
              – Direct-to-Room orders are valid for 24 hours. If an order
              exceeds this timeframe, a reassessment by the resident doctor will
              be required.
            </p>
            <p>
              – Ensure that the direct-to-room admission order is signed by your
              Attending Physician.
            </p>
            <p>
              – The direct-to-room order should include the following essential
              details:
            </p>

            <div className="pl-8">
              <ol className="list-[lower-alpha] space-y-1">
                <li>Patient’s full name with middle name</li>
                <li>Diagnosis</li>
                <li>Procedure or planned surgery if applicable</li>
                <li>Date of Admission</li>
                <li>Date of Issuance</li>
                <li>&quot;Direct-To-Room&quot; phrase</li>
                <li>Attending physician’s signature</li>
              </ol>
            </div>
          </div>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '9.What are the visitor and watcher guidelines at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              <span className="font-bold">Non-COVID Patients: </span>A maximum
              of two healthy adult visitors or watchers are permitted during
              admission.
              <div>
                Healthy visitors are welcome from 6 AM to 9 PM, except in
                Critical Care Units.
              </div>
            </li>
            <li>
              <span className="font-bold">Confirmed COVID Patients: </span> One
              adult watcher is permitted during admission.
            </li>
            <li>
              <span className="font-bold">
                General Guidelines for All Visitors:
              </span>
            </li>
            <div className="pl-4">
              <ul className="list-[revert] mt-2">
                <li>All visitors must observe physical distancing.</li>
                <li>
                  A surgical mask must be worn in designated areas within the
                  hospital, including critical care units, the emergency room,
                  and isolation rooms.
                </li>
                <li>
                  Please practice cough etiquette: ensure your surgical mask is
                  on when you cough or sneeze.
                </li>
                <li>
                  Change your mask if it becomes soiled or damp, dispose of used
                  masks in the yellow trash bin, and wash your hands afterward.
                </li>
                <li>
                  Visitors must diligently follow proper hand hygiene protocols,
                  such as frequent hand washing and the use.
                </li>
                <li>
                  Visitors experiencing symptoms of COVID-19 (e.g., fever,
                  cough, difficulty breathing) will not be allowed to visit
                  patients.
                </li>
              </ul>
            </div>
            <li>
              <span className="font-bold">Watcher/Visitor Requirements:</span>
            </li>
            <div className="flex flex-col nogap">
              <p>
                – Chong Hua Hospital requires patient watchers to be able-bodied
                adults.
              </p>
              <p>
                – For the safety of both patients and visitors, minors and
                seniors are discouraged from serving as watchers due to an
                increased risk of illness and falls within the hospital
                environment.
              </p>
              <p>
                – However, minors (7 years old and above) and seniors are
                welcome to visit during designated visiting hours, provided they
                adhere to infection control guidelines.
              </p>
            </div>
            <li>
              <span className="font-bold">Visiting hours:</span>
            </li>
            <div className="pl-4">
              <ul className="list-[revert] mt-2">
                <li>General visiting hours: 6 AM - 9 PM</li>
                <li>
                  Critical Care unit visiting hours: 9 AM - 12 NN and 6 PM - 9
                  PM
                </li>
              </ul>
            </div>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
]

export default AdmittingSection
