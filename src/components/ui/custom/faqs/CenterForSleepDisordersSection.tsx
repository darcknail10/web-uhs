/*
 * Created Date: August 15th 2025, 7:44:29 am
 * Author: Paolo Manlangit (pmanlangit@yondu.com)
 * Last Modified: August 22nd 2025, 4:21:23 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'

import BranchTable from './tables/BranchTable'

const branchInforHeader = ['Branch', 'Contact #', 'Operating Hours', 'Location']
const branchInformationData = [
  {
    branch: 'CEBU',
    contact: [
      { value: '761038' },
      { value: 'Pulmonary Unit: 0968-875-1324 |' },
      { value: '76240' },
    ],
    hours: ['Mon - Sat', '8:00 AM - 5:00 PM'],
    location: '3F Building C',
  },
  {
    branch: 'MANDAUE',
    contact: [
      { value: 'Pulmonary Unit' },
      { value: '0968-861-5812 / 233-8000 local 8549' },
    ],
    hours: ['Mon - Sat', '8:00 AM - 5:00 PM'],
    location: '5F Pulmonary Unit Hospital Building',
  },
]

const CenterForSleepDisordersSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <BranchTable header={branchInforHeader} data={branchInformationData} />
    ),
  },

  {
    topic:
      '1. What is a sleep study, and where is it done at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            A sleep study, also known as a polysomnogram (PSG), is a
            comprehensive test designed to diagnose various sleep disorders. It
            is performed overnight in our dedicated sleep laboratory and
            provides valuable data for identifying conditions such as sleep
            apnea, narcolepsy, restless leg syndrome, and other sleep-related
            issues.
          </p>
          <p>
            <span className="font-bold">For Chong Hua Hospital Cebu: </span>Our
            Sleep Laboratory is comfortably situated on the 11th floor of
            Building AB. You will have a dimly lit room equipped with a
            comfortable bed and furnishings, and you will be the only patient in
            the room.
          </p>
          <p>
            <span className="font-bold">For Chong Hua Hospital Mandaue: </span>
            The Sleep Laboratory is located on the 12th floor, Room 1223, of the
            Hospital Building.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '2. What types of sleep studies are offered at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            We offer specialized sleep studies to accurately diagnose and
            address your specific needs:
          </p>
          <ul className="list-disc pl-6 flex faq-flex-gap">
            <li>
              <span className="font-bold">
                Diagnostic Overnight Polysomnography (PSG):
              </span>
              <div className="faq-flex-gap">
                <p>
                  This overnight sleep study monitors and records various
                  physiological parameters while you sleep. Sensors and
                  electrodes are carefully placed on your scalp, face, chest,
                  limbs, and sometimes other parts of your body. These sensors
                  measure:
                </p>
                <ul className="list-[circle] pl-6">
                  <li>
                    Brain activity (through EEG, or electroencephalography)
                  </li>
                  <li>Eye movements (used to identify sleep stages)</li>
                  <li>Heart rate (through electrocardiogram or ECG)</li>
                  <li>
                    Breathing patterns (measured by airflow sensors and a chest
                    belt)
                  </li>
                  <li>
                    Blood oxygen levels (monitored through a pulse oximeter)
                  </li>
                  <li>
                    Leg movements (detected by sensors placed on your legs)
                  </li>
                </ul>
                <p>
                  The aim of a Diagnostic Overnight PSG is to provide detailed
                  insights into your sleep patterns and to help identify any
                  sleep disorders affecting your health and well-being. The
                  results enable our doctors to create an appropriate and
                  tailored treatment plan.
                </p>
              </div>
            </li>
            <li>
              <span className="font-bold">
                Split-night PSG with CPAP Titration:
              </span>
              <div className="faq-flex-gap">
                <p>
                  This type of sleep study is typically performed when moderate
                  to severe sleep apnea is suspected. It combines the diagnostic
                  process of a standard PSG with a CPAP titration to determine
                  the appropriate air pressure needed for treatment. The
                  protocol involves two halves:
                </p>
                <ol className="list-[lower-alpha] pl-6">
                  <li>
                    <span className="font-bold">First Half (Diagnosis):</span> A
                    standard PSG is conducted to diagnose the severity of sleep
                    apnea, monitoring brain activity, oxygen levels, heart rate,
                    and breathing patterns.
                  </li>
                  <li>
                    <span className="font-bold">
                      Second Half (CPAP Titration):
                    </span>{' '}
                    If sleep apnea is diagnosed as moderate to severe, the focus
                    shifts to determining the optimal pressure for Continuous
                    Positive Airway Pressure (CPAP) therapy, a common treatment
                    for obstructive sleep apnea. The sleep technician adjusts
                    the CPAP machine to find the correct air pressure that keeps
                    your airway open during sleep. This combined approach
                    streamlines the diagnosis and treatment in one overnight
                    study.
                  </li>
                </ol>
                <p>
                  By the end of the study, the healthcare provider will have
                  both diagnostic information and the required CPAP pressure
                  settings to manage your sleep apnea effectively. This combined
                  approach helps streamline the diagnosis and treatment of sleep
                  apnea in one overnight study.
                </p>
              </div>
            </li>

            <li>
              <span className="font-bold">Therapeutic Study:</span>
              <div className="faq-flex-gap">
                <p>
                  A CPAP Titration Study (or Therapeutic Study) is a sleep test
                  that helps determine the right air pressure to treat sleep
                  apnea using a CPAP machine. The CPAP machine helps you breathe
                  easily while you sleep by keeping your airway open.
                </p>

                <p>
                  If you have sleep apnea, your airway can get blocked during
                  sleep, causing you to stop breathing. This study helps figure
                  out the best pressure level on the CPAP machine to prevent
                  those breathing pauses.
                </p>

                <p>
                  You spend the night in a sleep lab, where the CPAP machine is
                  used. The sleep technician adjusts the air pressure from the
                  CPAP machine to find the right level that keeps your airway
                  open.
                </p>

                <p>
                  While you sleep, they monitor how well you breathe and if your
                  oxygen levels are steady. By the end of the night, the
                  technician will know the best air pressure for your CPAP
                  machine. This way, when you use the CPAP at home, it will be
                  set to the right pressure to keep you breathing well and
                  sleeping soundly.
                </p>

                <p>
                  This study helps find the perfect setting for your CPAP
                  machine, so you can sleep better and treat your sleep apnea.
                  The Biggest Reason for a Sleep Study – Excessive Daytime
                  Sleepiness.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. How do I schedule a sleep study at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            To schedule a sleep study, you will first need a doctor&apos;s
            prescription, as we cannot proceed without one. Once you have the
            order, please contact us to schedule an appointment at your earliest
            convenience.
          </p>
          <p>
            If you do not yet have a physician, we can refer you to our
            Pulmonary Unit. The unit will coordinate with our sleep physicians.
            The Pulmonary Unit is located on the 3rd floor of Building C, and
            you can reach them at 0968-875-1324 or through the CHH Fuente Trunk
            Line at (032) 255-8000, local 76240.
          </p>
          <p>
            For cancellations and rescheduling, we kindly ask that you make
            every effort to keep your scheduled appointment, as a sleep
            technician and room are reserved specifically for you. If you need
            to cancel or reschedule, please notify us at least three days in
            advance to avoid any inconvenience.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '4. How long does it take to get the results of a sleep study?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            It typically takes about one to two weeks for your sleep study
            results to be fully processed. After the study, a sleep technician
            will meticulously score every minute of the collected data, and a
            sleep doctor will then review it for final interpretation. The
            doctor will assess if a sleep disorder is present, determine its
            type, and create a comprehensive treatment plan if needed.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '5. How can I access my sleep study results?',
    content: (
      <FaqContainer>
        <div>
          <p>
            You can conveniently claim your results at the Pulmonary Unit. For
            patients residing outside Cebu or the province, the Unit Manager
            will gladly send the results to your email.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '6. How long does a sleep study take?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            A sleep study typically begins around 8:00 PM and concludes at
            approximately 6:00 AM. While there isn&apos;t a set time for you to
            fall asleep, we encourage you to go to sleep as soon as possible to
            maximize the observation time available during your sleep.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '7. How should I prepare for my sleep study?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            To ensure the most accurate results and a comfortable experience,
            please follow these preparation guidelines:
          </p>
          <div>
            <p>Before the Procedure:</p>
            <ul className="faq-list-ul faq-flex-nogap">
              <li>Take a shower before coming to the sleep lab.</li>
              <li>
                Please avoid using gels, creams, oils, or any other hair
                products.
              </li>
              <li>Do not apply facial creams, body lotion, or body cream.</li>
              <li>Wear or bring comfortable sleepwear.</li>
              <li>Avoid napping during the day.</li>
              <li>
                Refrain from engaging in strenuous physical activities for at
                least 6 hours before the procedure.
              </li>
              <li>Avoid drinking caffeinated or alcoholic beverages.</li>
              <li>Shave any facial hair in the chin area.</li>
              <li>Do not take sleeping pills.</li>
              <li>Have dinner before heading to the sleep lab.</li>
              <li>Remember to bring your doctor&apos;s prescription.</li>
              <li>Bring the approved charge slip.</li>
              <li>
                Only pediatric patients are permitted to have family members
                stay with them in the sleep laboratory room.
              </li>
              <li>
                If you have insurance, please secure a valid Letter of
                Authorization (LOA) before the procedure date.
              </li>
            </ul>
          </div>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '8. What happens during a sleep study?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            The primary purpose of a sleep study is to collect vital data during
            your sleep, including brain activity, heart rate, and breathing
            patterns. To achieve this, the following equipment will be used:
          </p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              Electrodes will be attached to your scalp (forehead, behind the
              ears, around the eyes, and below the chin) to monitor brain
              activity, eye movement, and muscle tone. These electrodes are
              secured with adhesive paste and cotton.
            </li>
            <li>
              Electrodes on your legs, below the knees, will monitor leg and
              body movements.
            </li>
            <li>
              Chest belts will be placed around your chest and abdomen to
              monitor nasal breathing.
            </li>
            <li>
              Nasal tubing, similar to oxygen tubing, will be used to monitor
              nasal breathing.
            </li>
            <li>
              A soft finger wrap will measure your oxygen levels throughout the
              night.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '9. Is the sleep study covered by HMO or PhilHealth?',
    content: (
      <FaqContainer>
        <div>
          <p>
            For most patients, the sleep study is at least partially covered by
            their insurance policies. However, it is essential to verify the
            specific details with your insurance company or policy provider.
            Many insurance companies do require pre-approval for sleep studies.
          </p>
        </div>
      </FaqContainer>
    ),
  },
]

export default CenterForSleepDisordersSection
