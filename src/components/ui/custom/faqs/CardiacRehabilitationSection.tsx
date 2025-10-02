/*
 * Created Date: August 15th 2025, 7:40:50 am
 * Author: Paolo Manlangit (pmanlangit@yondu.com)
 * Last Modified: September 1st 2025, 1:33:21 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'

import BranchTable from './tables/BranchTable'

const branchInforHeader = ['Branch', 'Contact #', 'Operating Hours', 'Location']
const branchInformationData = [
  {
    branch: 'CEBU',
    contact: [{ value: '76215' }],
    hours: [
      'Outpatient: Mon - Sat 7:00 AM - 12:00 PM',
      'Inpatient: Mon -Sat 1:00 PM - 3:00 PM',
    ],
    location: '2F Building C',
  },
]

const CardiacRehabilitationSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <BranchTable header={branchInforHeader} data={branchInformationData} />
    ),
  },

  {
    topic: '1. What is Cardiac Rehabilitation?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            Cardiac Rehabilitation is a professionally supervised program
            thoughtfully designed to enhance your cardiovascular health. It is
            particularly beneficial if you have experienced a heart attack,
            heart failure, angioplasty, or heart surgery, and it includes both
            exercises and vital health education.
          </p>
        </div>
      </FaqContainer>
    ),
  },

  {
    topic: '2. How much does the Cardiac Rehabilitation program cost?',
    content: (
      <FaqContainer>
        <div>
          <p>
            The cost of the Cardiac Rehabilitation program varies depending on
            the specific phase you are enrolling in or have been advised to
            join:
          </p>
          <div className="overflow-x-auto my-4">
            <table className="min-w-full border border-gray-300 text-center">
              <thead>
                <tr>
                  <th className="faq_border">Phase 1 (Package A)</th>
                  <th className="faq_border" colSpan={2}>
                    Phase 2 (Package B)
                  </th>
                  <th className="faq_border" colSpan={2}>
                    Phase 3 (Package C)
                  </th>
                </tr>
                <tr>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">Without Meal Planning</th>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">Without Meal Planning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="faq_border">₱8,126.00</td>
                  <td className="faq_border">₱15,697.20</td>
                  <td className="faq_border">₱15,219.20</td>
                  <td className="faq_border">₱28,676.40</td>
                  <td className="faq_border">₱28,198.40</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Other Services offered:</p>
          <div className="overflow-x-auto my-4">
            <table className="min-w-full border border-gray-300 text-center">
              <thead>
                <tr>
                  <th className="faq_border">Heart Failure (HF) Package</th>
                  <th className="faq_border">
                    Chronic Kidney Disease (CKD) Package
                  </th>
                  <th className="faq_border">Cancer (Onco) Package</th>
                  <th className="faq_border">
                    Peripheral Arterial Disease (PAD) Package
                  </th>
                </tr>
                <tr>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">With Meal Planning</th>
                  <th className="faq_border">With Meal Planning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="faq_border">₱11,015.05</td>
                  <td className="faq_border">₱11,015.05</td>
                  <td className="faq_border">₱11,015.05</td>
                  <td className="faq_border">₱15,015.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <span className="font-bold">Disclaimer:</span> For any
            clarifications regarding pricing, we encourage you to contact the
            unit directly, as rates are subject to change without prior notice.
            In the event of any discrepancy, the most updated information from
            our Billing Section will take precedence.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. Which Cardiac Rehabilitation program will I be enrolled in?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            A dedicated Cardiac Rehabilitation Specialist will assess your
            current condition to determine the most suitable phase for your
            enrollment. This assessment will take into account factors such as
            your diagnosis, any surgical procedures performed, and the time
            elapsed since your surgery.
          </p>
          <ul className="list-disc pl-6">
            <li>
              Phase 1 program: Consists of 8 sessions, followed by a treadmill
              stress test after the 8th session.
            </li>
            <li>
              Phase 2 program: Includes 24 sessions, with a treadmill stress
              test conducted after the 24th session.
            </li>
            <li>
              Phase 3 program: Comprises 48 sessions, culminating in a treadmill
              stress test after the 48th session.
            </li>
          </ul>
          <p>Other Services offered:</p>
          <ul className="list-disc pl-6">
            <li>
              <span className="font-bold">Heart Failure (HF) Package:</span> 24
              sessions, with a 6-minute Walk Test after the 24th session.
            </li>
            <li>
              <span className="font-bold">
                Chronic Kidney Disease (CKD) Package:
              </span>{' '}
              24 sessions, with a 6-minute Walk Test after the 24th session.
            </li>
            <li>
              <span className="font-bold">Cancer (Onco) Package:</span> 24
              sessions, with a 6-minute Walk Test after the 24th session.
            </li>
            <li>
              <span className="font-bold">
                Peripheral Arterial Disease (PAD) Package:
              </span>{' '}
              36 sessions, with a Treadmill Stress Test after the 24th session.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '4. How will I be informed about my Cardiac Rehabilitation schedule?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            Our Cardiac Rehabilitation Staff will conveniently send an SMS/text
            message to your provided contact number(s) the day before your
            scheduled appointment. This message will include a specific time
            that should be strictly followed. We kindly ask you to confirm your
            appointment by responding to the text message.
          </p>

          <p>
            Should you need to cancel or reschedule, please inform the Cardiac
            Rehabilitation Unit so that the cancelled time slot can be offered
            to other patients. If you wish to choose your own schedule, please
            communicate with our Cardiac Rehabilitation Staff to confirm
            availability.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '5. When will I receive my test results from the Cardiac Rehabilitation Unit?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="list-disc pl-6 mb-2">
            <li>
              <span className="font-bold">The Treadmill Stress Test</span>
              <ul className="list-[circle] pl-6">
                <li>
                  Results will typically be available within 3 to 5 working
                  days, though this can sometimes depend on the availability of
                  the Cardiac Rehabilitation Specialist.
                </li>
              </ul>
            </li>
            <li>
              <span className="font-bold">
                Cardiac Rehabilitation Progress Report
              </span>
              <ul className="list-[circle] pl-6">
                <li>
                  This report will be readily available once the Treadmill
                  Stress Test results have been released.
                </li>
              </ul>
            </li>
          </ul>
          <p className="italic">
            NOTE: Please note that the Cardiac Rehabilitation Specialist will
            prepare both the Cardiac Rehabilitation Progress report and the
            Treadmill Stress Test results. Once completed, our Cardiac
            Rehabilitation staff will collect these reports from the Cardiology
            Unit, and they will then be released to you at the Cardiac
            Rehabilitation Unit.
          </p>
          <ul className="list-disc pl-6">
            <li>
              <span>The 6-Minute Walk Test</span>
              <ul className="list-[circle] pl-6">
                <li>
                  Results for this test will be readily available once the
                  Cardiac Rehabilitation Specialist has finished interpreting
                  the data after the test.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '6. How will I know when my Cardiac Rehabilitation test results are available?',
    content: (
      <FaqContainer>
        <p>
          For your convenience, our Cardiac Rehabilitation staff will send an
          SMS/text message to inform you when your Treadmill Stress Test,
          6-Minute Walk Test, and Cardiac Rehabilitation Reports are ready for
          pickup at the Cardiac Rehabilitation Unit.
        </p>
      </FaqContainer>
    ),
  },
  {
    topic: '7. How long does the Cardiac Rehabilitation program take?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            On average, the cardiac rehabilitation program typically takes 1 to
            3 months to complete, assuming consistent participation.
          </p>
          <p>
            Each session is approximately 1 hour long, with the duration
            depending on how well the patient responds to the exercises.
          </p>
          <p>
            We recommend attending sessions three times a week, with an
            every-other-day interval, aligning with our operating days and
            hours.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '8. How should I prepare for my Cardiac Rehabilitation session?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            To ensure a productive and safe session, please prepare as follows:
          </p>
          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              Kindly arrive at the unit at least 15 minutes before your
              scheduled time.
            </li>
            <li>
              Wear comfortable attire, such as gym clothes, and rubber shoes for
              safety.
            </li>
            <li>Have a light meal and bring water to stay hydrated.</li>
            <li>Take your maintenance medication as prescribed.</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '9. How do I register for the Cardiac Rehabilitation Program?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            Registering for our Cardiac Rehabilitation Program is a
            straightforward process:
          </p>
          <ul className="pl-6 mb-2 faq-flex-gap">
            <li>
              <span className="font-bold">Step 1:</span> Please proceed to the
              Cardiac Rehabilitation Unit, located on the 2nd floor of Building
              C, just above the reception area near the General Radiology Unit.
              Alternatively, you may contact us at 255-8000 local 76215 for
              further inquiries.
            </li>
            <li className="faq-flex-gap">
              <p>
                <span className="font-bold">Step 2:</span> Present a referral
                note from a Cardiac Rehabilitation Specialist to our Cardiac
                Rehabilitation Staff.
              </p>
              <div className="pl-4">
                <span>NOTE:</span>
                <ul className="list-disc pl-6">
                  <li>
                    If you do not yet have a Cardiac Rehabilitation Specialist,
                    you will need to secure a referral note from your Attending
                    Cardiologist.
                  </li>
                  <li>
                    Patients must also schedule an appointment with a Cardiac
                    Rehabilitation Specialist to obtain a referral note
                    indicating which program to enroll in.
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <span className="font-bold">Step 3:</span> A Cardiac
              Rehabilitation Fellow will assess you, provide an orientation to
              the program, and obtain your consent.
            </li>
            <li className="faq-flex-gap">
              <p>
                <span className="font-bold">Step 4:</span> Register at our
                institution through our reception to obtain a Hospital
                Identification Number.
              </p>
              <div className="pl-4">
                <span>NOTE:</span>
                <ul className="list-disc pl-6">
                  <li>
                    For patients with an existing Chong Hua Hospital record,
                    please proceed directly to Step 5 after completing Step 3.
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <span className="font-bold">Step 5:</span> Our Cardiac
              Rehabilitation Staff will issue a charge slip for payment at the
              Billing Section.
            </li>
            <li>
              <span className="font-bold">Step 6:</span> Present the charge slip
              to the Billing Section for payment. Please contact our Billing
              Section for any online transactions and queries.
            </li>
            <li>
              <span className="font-bold">Step 7:</span> Present your payment
              receipt to the Cardiac Rehabilitation Staff at the Cardiac
              Rehabilitation Unit.
            </li>
            <li className="faq-flex-gap">
              <p>
                <span className="font-bold">Step 8:</span> The Cardiac
                Rehabilitation Staff will secure all necessary requirements.
                (Please refer to the list of requirements below).
              </p>
              <p className="font-bold">8.1. Requirements</p>
              <ul className="list-disc pl-6 mb-2">
                <li>Referral Note from a Cardiac Rehabilitation Specialist.</li>
                <li>
                  Medical Certificate and Medical Abstract (from the
                  Hospital/Institution where you were previously admitted or
                  where any surgical procedure was performed).
                </li>
                <li>
                  Discharge Instruction or Discharge Summary (from the
                  Hospital/Institution where you were previously admitted or
                  where any surgical procedure was performed, or an Updated List
                  of Discharge/Maintenance Medication and Diet).
                </li>
                <li>
                  Latest Imaging and Blood Test Results, including Lipid
                  Profile, ECG Report, 2D Echo Report, Stress Test result, and
                  cardiac procedure reports such as Coronary Angiogram,
                  Percutaneous Coronary Intervention (PCI), or Open-Heart
                  Surgery.
                </li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Step 9:</span> Finally, our Cardiac
              Rehabilitation Staff will provide an orientation on our policies,
              protocols, safety reminders, necessary preparations, and the
              scheduling of your cardiac rehabilitation sessions.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
]

export default CardiacRehabilitationSection
