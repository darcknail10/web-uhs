/*
 * Created Date: February 10th 2025, 11:26:05 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 25th 2025, 12:46:59 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../table'

const branchInforHeader = ['Branch', 'Contact #', 'Operating Hours', 'Location']
const branchInformationData = [
  {
    branch: 'CEBU',
    contact: ['76139 / +63 968 870 2330'],
    hours: ['Mon - Fri 7:00 AM - 3:00 PM |', ' Sat 7:00 AM - 12:00 NN'],
    location: 'GF Building A/B',
  },
  {
    branch: 'MANDAUE',
    contact: ['82203 | 82205', '0917-777-9745'],
    hours: ['Mon - Fri 7:00 AM - 3:00 PM |', ' Sat 7:00 AM - 12:00 NN'],
    location: 'UGF Hospital Lobby',
  },
]

const ExecutiveHealthUnitSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <div>
        <Table className="border rounded-lg shadow-md text-center">
          <TableHeader>
            <TableRow>
              {branchInforHeader.map(item => (
                <TableHead key={item} className="text-center">
                  {item}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {branchInformationData.map(branch => (
              <TableRow key={branch.branch}>
                <TableCell>{branch.branch}</TableCell>
                <TableCell>
                  {branch.contact.map(contact => (
                    <p key={contact}>{contact}</p>
                  ))}
                </TableCell>
                <TableCell>
                  {branch.hours.map(hour => (
                    <p className="whitespace-nowrap" key={hour}>
                      {hour}
                    </p>
                  ))}
                </TableCell>
                <TableCell>{branch.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    ),
  },
  {
    topic: '1. What is Executive Health Unit (EHU)?',
    content: (
      <FaqContainer>
        <div>
          <p>
            The
            <span className="font-bold"> Executive Health Unit (EHU) </span>
            is a specialized healthcare service thoughtfully designed for
            high-level executives, business leaders, and individuals with
            demanding professional roles. Our unit offers personalized,
            comprehensive health assessments, preventive care, and medical
            services, all tailored to meet the unique needs of every busy
            individual.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '2. What services do you offer?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-2">
          <p>
            The EHU creates comprehensive packages to screen for and detect most
            diseases in their earliest stages. Our plans include a variety of
            laboratory examinations and other special procedures, all arranged
            to be efficiently completed in less than a day.
          </p>

          <p>We offer several tailored plans:</p>

          <div>
            <ul className="faq-list-ul faq-flex-nogap">
              <li>EHU/ECU Plan 1 (Basic Health Check-Up)</li>
              <li>EHU/ECU Plan 2 (Cardiovascular Check-Up)</li>
              <li>
                EHU/ECU Plan 3 (Comprehensive Check-Up with Treadmill Stress
                Test)
              </li>
              <li>
                EHU/ECU Plan 4 (Comprehensive Check-Up without Treadmill Stress
                Test)
              </li>
              <li>EHU/ECU Plan 5 (Kidney Plan)</li>
              <li>EHU/ECU Plan 6 (Diabetic Panel)</li>
              <li>EHU/ECU Plan 7 (Women’s Health Check-Up)</li>
              <li>EHU/ECU Plan 8 (Sports Cardiology)</li>
            </ul>
          </div>

          <p className="pt-2">
            <span className="text-red-600 ">***</span> additional tests may be
            added per request or upon the recommendation of our in-house doctor
            or your attending physician.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. Do you arrange consultations?',
    content: (
      <FaqContainer>
        <div>
          <p>
            Yes, the EHU can arrange appointments with in-house doctors,
            preferably prior to your appointment and once your test results are
            available.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '4. When and how can I get my test results?',
    content: (
      <FaqContainer>
        <div>
          <p>
            Results are typically ready after three working days, except for
            biopsy procedures, which take five working days. The EHU staff will
            inform you when results are ready for pick-up, or you may opt for
            courier delivery. Test results can also be viewed via the
            hospital&apos;s portal app.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '5. Do you accept HMO?',
    content: (
      <FaqContainer>
        <div>
          <p>
            HMO coverage for executive check-ups depends on the premium and
            benefits of your specific HMO account. Please contact your HMO
            provider to inquire about your benefits. Once approved, your HMO
            will contact the EHU to schedule your appointment. Some HMO
            companies may provide a letter of guarantee addressed to Chong Hua
            Hospital in Cebu or Mandaue, which you should bring to your
            appointment.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '6. What are the special Instructions and preparations before a procedure or test?',
    content: (
      <FaqContainer>
        <div>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <span className="font-bold">BLOOD CHEMISTRY TESTS</span> – Fasting
              is mandatory for at least 10 hours prior to blood extraction. You
              may drink sips of water, but there should be no caloric intake.
            </li>
            <li>
              <span className="font-bold">STOOL OCCULT SAMPLE</span> – If a
              stool sample is required, avoid red meat and foods containing iron
              for at least three days before your appointment.
            </li>
            <li>
              <span className="font-bold">URINE SAMPLE</span> – Urine samples
              can be collected within the hospital premises, unless a 24-hour
              urine collection is requested.
            </li>
            <li>
              <span className="font-bold">24 HOUR URINE COLLECTION</span> (This
              test is collected if your doctor requires this test done. If not
              indicated, <span className="font-bold">NO</span> need to follow
              the steps written below):
              <div className="pl-4">
                <ul className="list-[revert] mt-2">
                  <li>
                    <p className="font-semibold">
                      STEPS FOR 24 HOUR URINE COLLECTION
                    </p>
                  </li>
                </ul>

                <ol className="list-decimal pl-6 space-y-1 pb-2">
                  <li>
                    Prepare 3 pieces of clean and empty 1-liter water bottles.
                  </li>
                  <li>
                    Place a label on each bottle containing the patient&apos;s
                    NAME, BIRTHDATE, DATE & TIME of the start of urine
                    collection.
                  </li>
                  <li>
                    Disregard the first urine sample, then start timing for the
                    next 24 hours.
                  </li>
                  <li>
                    All urine voided thereafter must be collected completely and
                    placed inside the prepared clean water bottle. Take care not
                    to spill the urine. A clean plastic funnel may be used for
                    this purpose.
                  </li>
                  <li>
                    Consecutive urine samples collected may be added to the
                    previous samples in the same bottle. Cover bottles tightly.
                    Keep it in a bucket with ice to keep it cool.
                  </li>
                  <li>
                    A <span className="font-bold">REQUIRED</span> blood sample
                    for plasma creatinine is extracted at the 12th hour of the
                    urine collection.
                  </li>
                  <li>Submit all urine collected for 24 hours. </li>
                  <li>
                    Keep the bottles cool, ideally placed on ice during
                    transport to the laboratory.
                  </li>
                </ol>
              </div>
            </li>
            <li>
              <span className="font-bold">
                {'TRANSVAGINAL ULTRASOUND AND PAP SMEAR '}
              </span>
              – If this test is included in your package or requested by your
              doctor, please avoid sexual contact for at least three days. If
              you have your period, you may opt to reschedule the said
              procedure.
            </li>
            <li>
              <span className="font-bold">
                {'IMAGING (ULTRASOUND, SCAN OR MRI) '}
              </span>
              – If any of the following tests is requested, kindly take note of
              the following:
              <ul className="list-[revert] pl-6">
                <li>
                  <span className="font-bold">
                    WHOLE ABDOMEN/UPPER ABDOMEN ULTRASOUND/CT SCAN OR MRI
                  </span>
                  : 4-6 hours fasting is required
                </li>
                <li>
                  <span className="font-bold">
                    LOWER ABDOMEN ULTRASOUND OR SCAN
                  </span>
                  : Fasting is not required, but you may be instructed not to
                  void for a few hours for some procedures. Please ask the staff
                  for specific instructions.
                </li>
                <li>
                  <span className="font-bold">BREAST ULTRASOUND/MAMMOGRAM</span>
                  : No preparations are needed, but it is preferably done two
                  weeks after your menstrual period.
                </li>
              </ul>
            </li>
            <li>
              <span className="font-bold">
                {'TREADMILL STRESS TEST (CARDIO EXERCISE) '}
              </span>
              – This is a special non-invasive cardio procedure which requires
              patients not take beta blocker medications at least two days
              before the procedure. Please inform the staff of your current
              medications prior to the appointment or procedure. In performing
              this procedure, it is best to wear comfortable clothes like the
              following:
              <ul className="list-[square] pl-6">
                <li>Jogging or loose pants or shorts</li>
                <li>T-shirt</li>
                <li>Rubber or running shoes</li>
                <li>Extra clothes or face towel</li>
              </ul>
            </li>
            <li>
              <span className="font-bold">PULMONARY FUNCTION TESTS</span> – This
              test is often included in an executive checkup to assess health
              and respiratory function. If this test is part of your plan, you
              need to have some preparation prior to conducting the procedure.
              This test will be rescheduled if you are developing respiratory
              symptoms.
              <ul className="list-[square] pl-6">
                <li>Eat a light meal.</li>
                <li>Avoid smoking for at least 12 hours before the test.</li>
                <li>
                  For patients using respiratory inhalers or nebulizing
                  medications, please put on hold any inhalers or nebulization
                  medication for
                  <ul className="list-disc pl-6">
                    <li>12 hours for inhaler medications</li>
                    <li>4-6 hours for nebulization medication</li>
                  </ul>
                </li>
                <li>Wear comfortable clothes and remove tight belts.</li>
                <li>Remove nail polish and nail extensions.</li>
              </ul>
            </li>
            <li>
              <span className="font-bold">{'BONE DENSITOMETRY '}</span>– Do not
              consume any dairy or milk products, pastries, or calcium
              supplements for at least 24 hours prior to your scheduled
              procedure.
            </li>
            <li>
              <span className="font-bold">
                {'EYE EXAMINATION PROCEDURE/TESTS  '}
              </span>
              – If an eye check-up is part of your plan, please bring your
              reading glasses for proper vision evaluation.
            </li>
          </ol>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '7. How much is the cost of the package? ',
    content: (
      <FaqContainer>
        <div>
          <p>
            For the actual cost of a package, please contact an EHU specialist
            who can provide a tailor-fit quote based on your needs, convenience,
            and affordability.
          </p>
        </div>
      </FaqContainer>
    ),
  },
]

export default ExecutiveHealthUnitSection
