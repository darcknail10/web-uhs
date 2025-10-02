/*
 * Created Date: February 11th 2025, 10:13:43 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: February 20th 2025, 4:11:54 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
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

const branchInformations = [
  {
    branch: 'Cebu',
    contact: '75207',
    optHours: 'Mon - Sat 7:00 AM - 3:00 PM',
    location: '3F Building C',
  },
  {
    branch: 'Mandaue',
    contact: '8326',
    optHours: 'Mon - Sat 8:00 AM - 4:00 PM',
    location: '3F Hospital Bldg',
  },
]
const EndoscopySection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Branch</TableHead>
                <TableHead>Contact #</TableHead>
                <TableHead>Operation Hours</TableHead>
                <TableHead>Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {branchInformations.map(item => (
                <TableRow key={item.branch}>
                  <TableCell>{item.branch}</TableCell>
                  <TableCell>{item.contact}</TableCell>
                  <TableCell>{item.optHours}</TableCell>
                  <TableCell>{item.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <i>
            *Holidays – Coverage Based on Memo: Skeletal Workforce or On-Call,
            with Additional Surcharge
          </i>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Services',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            Endoscopic procedures are minimally invasive tests that help
            diagnose and treat conditions affecting the digestive system. Below
            is an overview of common procedures and their estimated duration.
          </p>
          <p>
            <strong>Upper Gastrointestinal Procedures</strong>
          </p>
          <p>
            These procedures examine the esophagus, stomach, and upper small
            intestine to diagnose and treat various conditions.
            <ul className="faq-list-ul">
              <li>
                <strong>Gastroscopy (EGD)</strong> - Typically takes 5-10
                minutes, but may last 30 minutes to 1 hour in complex cases.
              </li>
              <li>
                <strong>
                  Endoscopic Retrograde Cholangiopancreatography (ERCP)
                </strong>{' '}
                - Used to examine the bile ducts and pancreas. Due to its
                complexity, hospital admission is required.
              </li>
              <li>
                <strong>
                  Percutaneous Endoscopic Gastrostomy (PEG) Insertion
                </strong>{' '}
                - A feeding tube is placed directly into the stomach. The time
                required depends on the patient&apos;s condition.
              </li>
              <li>
                <strong>PEG Replacement / Removal</strong> - The duration varies
                depending on case complexity.
              </li>
              <li>
                <strong>Esophageal Dilatation</strong> - Used to widen a
                narrowed esophagus to improve swallowing. Time depends on the
                patient&apos;s needs.
              </li>
              <li>
                <strong>Rubber Band Ligation of Esophageal Varices</strong> - A
                procedure to treat and prevent bleeding from enlarged veins in
                the esophagus.
              </li>
              <li>
                <strong>Injection Sclerotherapy</strong> - Used to manage
                bleeding in the digestive tract.
              </li>
              <li>
                <strong>Injection Hemostasis</strong> - Performed to stop
                gastrointestinal bleeding.
              </li>
              <li>
                <strong>Argon Plasma Coagulation (APC)</strong> - A technique
                used to remove abnormal tissue and control bleeding.
              </li>
            </ul>
          </p>
          <p>
            <strong>Lower Gastrointestinal Procedures</strong>
          </p>
          <p>
            These procedures examine the colon and rectum for abnormalities.
            <ul className="faq-list-ul">
              <li>
                <strong>Colonoscopy </strong> - Typically lasts 15–30 minutes,
                but may extend to 1 hour or more in complex cases.
              </li>
              <li>
                <strong>Flexible Sigmoidoscopy</strong> - A 10–20 minute
                procedure that evaluates the lower portion of the colon.
              </li>
              <li>
                <strong>Polypectomy (Hot and Cold)</strong> - The removal of
                polyps (abnormal growths) in the colon. Duration depends on
                polyp size and location.
              </li>
              <li>
                <strong>Rectal Imprint</strong> - A diagnostic procedure
                performed as needed.
              </li>
            </ul>
          </p>

          <p>
            Important Reminders
            <ul className="faq-list-ul">
              <li>
                Procedure times are estimates and may vary depending on
                individual cases.
              </li>
              <li>
                Additional treatments may be required based on a doctor’s
                evaluation.
              </li>
              <li>
                Some procedures require preparation, such as fasting or bowel
                cleansing.
              </li>
            </ul>
          </p>
          <p>
            For further inquiries, please contact Chong Hua Hospital via
            Facebook Messenger.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Written Prescription',
    content: (
      <FaqContainer>
        <div>
          <p>
            If a digital consultation was conducted, please ensure to present a
            clear photo of your doctor&apos;s prescription or any other required
            proof on the day of the procedure. This helps confirm medical
            instructions and ensures a smooth process.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Scheduling',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            <strong>Scheduling:</strong> Clinic doctors or your attending
            physician will coordinate with the Endoscopy Unit for appointment
            scheduling.
          </li>
          <li>
            <strong>Pre-Procedure Consultation:</strong> A doctor&apos;s
            consultation is required before undergoing any endoscopic procedure.
            The schedule must be mutually agreed upon by both the patient and
            the performing doctor.
          </li>
          <li>
            <strong>Strictly by Appointment:</strong> Walk-in patients are{' '}
            <strong>NOT allowed.</strong> All procedures must be scheduled in
            advance.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Access to Results',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            <strong>Endoscopy Results</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              Result Claiming: Results can be claimed after completing the
              billing process. Please present the official receipt or charge
              slip with an “Approved” stamp at the Endoscopy reception area.
            </li>
            <li>
              Digital Access: Results can also be viewed online via the PXI
              portal by following these steps:
              <ul className="faq-list-ul" style={{ listStyleType: 'numeric' }}>
                <li>Visit https://pxi.chonghua.com.ph</li>
                <li>Log in using patient credentials.</li>
                <li>
                  Navigate to the Results section and select the procedure.
                </li>
                <li>Download or view the report as needed.</li>
              </ul>
            </li>
          </ul>

          <p>
            <strong>Biopsy Results</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              <strong>Claiming of Results:</strong> Histopathology results are
              available 7–10 working days after the procedure and can be claimed
              at the Histopathology Office.
            </li>
            <li>
              <strong>No Online Access:</strong> Biopsy results are not
              available on the PXI portal.
            </li>
            <li>
              Claiming via a Representative: If someone else is claiming the
              result on behalf of the patient, they must present:
              <ul className="faq-list-ul">
                <li>A signed authorization letter from the patient.</li>
                <li>A valid ID of the patient.</li>
                <li>A valid ID of the representative.</li>
              </ul>
            </li>
            <li>
              Request for Email Delivery: Patients who prefer to receive results
              via email must visit the Histopathology Office on the day of the
              procedure to:
              <ul className="faq-list-ul">
                <li>Sign a consent form.</li>
                <li>Provide the necessary details for email delivery.</li>
              </ul>
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Preparations',
    content: (
      <FaqContainer>
        <p>
          <strong>Fasting Guidelines for Endoscopic Procedures</strong>
        </p>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            <strong>Gastroscopy Procedures:</strong> Must undergo total fasting
            for at least 6-8 hours before the procedure.
          </li>
          <li>
            <strong>Colonoscopy Procedures:</strong> Requires 6-8 hours of total
            fasting, along with laxative intake the night before, as prescribed
            by the doctor during consultation.
          </li>
          <li>
            <strong>Extended Fasting:</strong> If fasting exceeds 8 hours, the
            patient will still be accommodated.
          </li>
          <li>
            <strong>Definition of Total Fasting:</strong> No food and no water
            intake during the fasting period. For further instructions, please
            consult a doctor.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Patient Requirements',
    content: (
      <FaqContainer>
        <p>
          <strong>General Requirements:</strong>
        </p>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            <strong>Doctor&apos;s Request/Prescription:</strong> If the
            consultation was conducted online, a clear photo of the doctor’s
            prescription may be presented to the staff.
          </li>
          <li>
            <strong>PhilHealth ID or Member&apos;s Data Record:</strong> If
            unavailable, a photo of the ID or PhilHealth number will be
            accepted.
          </li>
        </ul>
        <p style={{ marginTop: '20px' }}>
          <strong>For Patients with Insurance:</strong>
        </p>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            <strong>Letter of Authorization (LOA):</strong> Ensure the correct
            hospital name (Fuente or Mandaue) is indicated.
          </li>
          <li>
            <strong>Validity & PhilHealth Requirements:</strong> Confirm the
            validity date and any required PhilHealth documents for coverage.
          </li>
          <li>
            <strong>Insurance Coverage Verification:</strong> Check with the
            insurance provider if they provide a statement of non-covered items
            and clarify any coverage limits for the procedure.
          </li>
          <li>
            <strong>LOA Processing:</strong> Obtain an LOA at the HMO office
            (Ground Floor, Building A/B) at least one day before the scheduled
            procedure.
          </li>
        </ul>

        <p style={{ marginTop: '20px' }}>
          <strong>Additional Requirements (if applicable):</strong>
        </p>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            <strong>PWD Patients:</strong> Present a valid{' '}
            <strong>PWD ID.</strong>
          </li>
          <li>
            <strong>Senior Citizens:</strong> Present a valid{' '}
            <strong>Senior Citizen ID.</strong>
          </li>
          <li>
            <strong>Cardiology Clearance:</strong> Required if deemed necessary
            by the doctor.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Swab Testing',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              In-patients: <strong>A swab test is</strong> NOT required{' '}
              <strong>
                unless specifically requested by the attending physician.
              </strong>
            </li>
            <li>
              Out-patients: <strong>A swab test is</strong> NOT needed{' '}
              <strong>
                unless deemed necessary by the attending physician.
              </strong>
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Pre-procedure Reminders',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            <strong>Personal Items:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              Bring a black pen for signing documents during the assessment.
            </li>
            <li>Remove nail polish and gel accessories from both hands.</li>
            <li>
              Jewelry, accessories, and dentures must be removed before the
              procedure.
            </li>
          </ul>

          <p>
            <strong>Assistance & Recovery:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              An able-bodied adult must accompany you on the day of your
              procedure, as dizziness may occur after recovery.
            </li>
            <li>Do NOT drive after the procedure.</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Estimated Costs & Additional Charges for Endoscopic Procedures',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            <strong>
              Endoscopic Retrograde Cholangiopancreatography (ERCP)
            </strong>
          </p>
          <p>
            <strong>Estimated Cost:</strong>
          </p>
          <ul className="faq-list-ul">
            <li>₱80,000.00 - ₱150,000.00</li>
          </ul>
          <p>
            <strong>Charges for ERCP with Anesthesia:</strong>
          </p>
          <ul className="faq-list-ul">
            <li>
              Includes:
              <ul className="faq-list-ul">
                <li>Procedure cost</li>
                <li>Anesthesia fees</li>
                <li>
                  Two doctor&apos;s fees (Gastroenterologist & Anesthesiologist)
                </li>
                <li>
                  <strong>Biopsy charges</strong> (if applicable)
                </li>
              </ul>
            </li>
          </ul>
          <p>
            <strong>Note:</strong>
          </p>
          <ul className="faq-list-ul">
            <li>
              Doctor&apos;s professional fee is NOT included in the estimated
              cost. Please discuss with the attending physician during
              consultation.
            </li>
            <li>
              Government Assistance Programs: CHAMP and other government
              assistance programs DO NOT cover ERCP unless specified in the
              Guarantee Letter.
            </li>
          </ul>
          <p>
            <strong>Biopsy Charges (if applicable):</strong>
          </p>
          <ul className="faq-list-ul">
            <li>
              Estimated cost: ₱2,785.00 - ₱5,013.00 (depending on the number of
              specimens)
            </li>
          </ul>
          <p>
            <strong>Additional Supply Costs:</strong>
          </p>
          <ul className="faq-list-ul">
            <li>
              If additional findings require further intervention (e.g., biopsy
              removal or bleeding management), extra charges may apply for
              additional accessories and supplies.
            </li>
          </ul>
          <p>
            <strong>Personal Protective Equipment (PPE) & N95 Mask:</strong>
          </p>
          <ul className="faq-list-ul">
            <li>
              If required for endoscopy or colonoscopy, an additional fee of
              ₱500.00 - ₱1,000.00 may apply.
            </li>
            <li>
              The necessity of PPE and an N95 mask will be determined by the
              attending physician on a case-to-case basis.
            </li>
          </ul>
          <p>
            <strong>Disclaimer:</strong> For any clarifications regarding
            pricing, please contact the unit directly, as rates are subject to
            change without prior notice. In the event of any discrepancy, the
            updated information in the Billing Section shall take precedence.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      'Insurance (HMO/Health Maintenance Organization)/ Philhealth Coverage Guidelines',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            <strong>Insurance Acceptance:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              Insurance is accepted, provided that a Letter of Authorization
              (LOA) or Guarantee of Payment (GOP) is issued before the scheduled
              procedure.
            </li>
            <li>
              The validity date of the LOA/GOP must cover the procedure date.
            </li>
            <li>
              If you opt to use insurance, please{' '}
              <strong>inform our unit staff</strong> upon arrival for the
              procedure.
            </li>
          </ul>

          <p>
            <strong>Important LOA Checks:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              The specific procedure listed in the LOA must match the written
              prescription.
            </li>
            <li>
              The hospital site/location (CHH Cebu or CHH Mandaue) must be
              clearly specified.
            </li>
          </ul>

          <p>
            <strong>PhilHealth Coverage:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              The total hospital bill will be adjusted based on the PhilHealth
              case rate, depending on the specific diagnosis.
            </li>
            <li>
              To ensure proper application of PhilHealth benefits, the Member
              Data Record (MDR) must be presented during treatment.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Referrals',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            <strong>For Patients with a Referral:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              A gastroenterologist consultation is required before proceeding
              with the procedure, even with a referral.
            </li>
          </ul>
          <p>
            <strong>For Patients Referred from Another Hospital:</strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              If the procedure is not available at the referring hospital, a
              gastroenterologist consultation is still necessary before
              scheduling.
            </li>
            <li>
              After the family selects a gastroenterologist and completes the
              consultation, the resident physician must coordinate with the
              gastroenterologist for further instructions.
            </li>
          </ul>
          <p>
            <strong>
              For Admitted Patients from Another Hospital (Procedure to be
              Performed at Chong Hua Hospital):
            </strong>
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              The nurses&apos; station at the referring hospital must coordinate
              with the Endoscopy Unit for proper scheduling.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
]

export default EndoscopySection
