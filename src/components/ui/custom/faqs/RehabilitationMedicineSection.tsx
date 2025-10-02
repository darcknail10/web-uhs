/*
 * Created Date: February 12th 2025, 8:13:42 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: February 12th 2025, 11:22:20 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'
import FaqTableBox from '@/components/layouts/faqs/FaqTableBox'
import FaqTableContainer from '@/components/layouts/faqs/FaqTableContainer'

const RehabilitationMedicineSection: FaqType[] = [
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
              <p>8541 | 8543</p>
              <p>09688620155</p>
              <p>chhm_rehab@chonghua.com.ph</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Operation Hours</p>
              <div>
                <p>Mon - Fri 8:00 AM - 8:00 PM</p>
                <p>Sat 8:00 AM - 5:00 PM</p>
              </div>
            </FaqTableBox>
            <FaqTableBox>
              <p>Location</p>
              <p>5F Hospital Bldg</p>
            </FaqTableBox>
          </FaqTableContainer>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Unit Info',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            CHHM Rehabilitation Medicine provides physical and occupational
            therapy; designed to implement personalized, maximally effective,
            comprehensive rehabilitation programs for medical, industrial,
            sports, and other neuromusculoskeletal-related injuries.
          </li>
          <li>
            CHHM Rehabilitation Medicine offers consultation before the start of
            initial therapy.
          </li>
          <li>
            CHHM Rehabilitation Medicine is NOT affiliated with Cebu Rehab
            Medics Inc.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Services',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>Rehabilitation services include, but are not limited to: </p>
          <ol className="faq-list-ol faq-flex-gap">
            <li>Physiatric evaluation and diagnosis by the PM&R specialist</li>
            <li>Physical Therapy (PT) Services</li>
            <ol className="faq-sublist-ol list-[lower-alpha] faq-flex-gap">
              <li>Electrical modalities</li>
              <ol className="faq-sublist-sub-ol list-[lower-roman]">
                <li>Transcutaneous Electrical Nerve Stimulation (TENS)</li>
                <li>Interferential Current (IFC)</li>
              </ol>
            </ol>
            <li>Ultrasound Therapy</li>
            <li>Combination Therapy</li>
            <li>Laser Therapy</li>
            <li>Shockwave Therapy</li>
            <li>Light Therapy - Infrared Radiation</li>
            <li>Cold Therapy / Cryotherapy</li>
            <li>Mechanical</li>
            <ol className="faq-sublist-ol list-[lower-alpha] faq-flex-gap">
              <li>Intermittent Cervical Traction</li>
              <li>Intermittent Lumbar Traction</li>
            </ol>
            <li>Intermittent Pneumatic Compression System</li>
            <li>Therapeutic Excercise</li>
            <li>Manual Therapy / Manipulation</li>
            <li>Sports / Athletic Management</li>
            <li>Occupational Therapy (OT) Services</li>
            <ol className="faq-sublist-ol list-[lower-alpha] faq-flex-gap">
              <li>Splinting (hands only)</li>
              <li>Ultrasound Therapy</li>
              <li>Vitalstim, Dysphagia Program</li>
              <li>Cognitive and Perceptual Intervention</li>
              <li>Speech and Language</li>
              <li>Therapeutic exercises</li>
              <li>Activities of Daily Living (ADL) Retraining</li>
              <li>Work Hardening Program</li>
            </ol>
            <li>Home / Environmental Modifications</li>
          </ol>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Doctors',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              The following doctors are holding clinic/consultation at Rehab
              Medicine.
            </li>
            <li>Consultation fee is ₱600</li>
          </ul>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Dr. Elda Grace G. Anota</p>
              <p>Monday and Wednesday 12nn - 4pm</p>
              <p>Tuesday and Thursday 5pm - 7pm</p>
              <p>Saturday 9am - 12nn</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Rhoel James Timothy O. Dejaño</p>
              <p>Monday to Friday 10am, by appointment only</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Alfred Adams Angulo</p>
              <p>Tuesday and Thursday 11:30am - 2pm</p>
              <p>Saturday 1pm - 3pm</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Merzia Silva</p>
              <p>Monday, Wednesday and Friday 10am - 12nn</p>
            </FaqTableBox>
          </FaqTableContainer>
          <ul className="faq-list-ul faq-flex-gap">
            <li>Other affiliated doctors:</li>
            <ul className="faq-list-ul faq-flex-gap list-[circle]">
              <li>Dr. Mary Jeanne O. Flordelis</li>
              <li>Dr. Jorgen Y. Lim</li>
              <li>Dr. Jeremy Flordelis</li>
            </ul>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Therapy Duration',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>For 1 area it ranges 45mins - 1 hour.</li>
            <li>For 2 areas and more 2 hours.</li>
          </ul>
          <p>Note on the therapy:</p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              Different physical or occupational therapists might be assigned
              depending on available schedules.
            </li>
            <li>
              The patient is allowed to choose/request a therapist he/she
              prefers depending on the available schedules of the therapist.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Prices and Discounts as of Jan 2025',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>The doctor&apos;s consultation fee is ₱600</li>
            <li>
              Rates for PT/OT treatment vary depending on the doctor&apos;s
              orders/management.
            </li>
            <li>Charging based on PER DIAGNOSIS per treatment.</li>
            <li>Discount for Senior Citizen is automatically applied.</li>
            <li>
              For PWD patients, please bring a government-issued ID to present
              during payment.
            </li>
            <li>Home Service PT charge is currently not available.</li>
          </ul>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Services</p>
              <p>Physical Therapy Basic Fee</p>
              <ul className="faq-list-ul faq-flex-gap">
                <li>ES/TENS/IFC</li>
                <li>HMP</li>
                <li>Ultrasound</li>
                <li>Infrared Radiation</li>
                <li>Paraffin Wax Bath</li>
                <li>Exercises (all types and all kinds)</li>
                <li>Without Exercise +1 special modality</li>
              </ul>
            </FaqTableBox>
            <FaqTableBox>
              <p>Cash</p>
              <p>₱780</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Insurance</p>
              <p>₱1114</p>
            </FaqTableBox>
          </FaqTableContainer>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Services</p>
              <p>Occupational Therapy Basic Fee</p>
              <ul className="faq-list-ul faq-flex-gap">
                <li>ES/TENS/IFC</li>
                <li>HMP</li>
                <li>Ultrasound</li>
                <li>Infrared Radiation</li>
                <li>Paraffin Wax Bath</li>
                <li>Exercises (all types and all kinds)</li>
                <li>Without Exercise +1 special modality</li>
              </ul>
            </FaqTableBox>
            <FaqTableBox>
              <p>Cash</p>
              <p>₱780</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Insurance</p>
              <p>₱1114</p>
            </FaqTableBox>
          </FaqTableContainer>
          <strong>Additional/Special Modalities:</strong>
          <div className="flex flex-row">
            <div className="w-1/3">
              <FaqTableContainer>
                <FaqTableBox>
                  <p>Services</p>
                  <p>COMBI</p>
                  <p>CRYO</p>
                  <p>LASER</p>
                  <p>TRACTION</p>
                  <p>SHOCKWAVE</p>
                  <p>LYMPHASTIM</p>
                  <p>VITALSTIM</p>
                  <p>ULTRASOUND MORE THAN 2 AREAS</p>
                  <p>SUPER INDUCTIVE SYSTEM (SIS)</p>
                  <p>FOCUSED SHOCKWAVE</p>
                </FaqTableBox>
              </FaqTableContainer>
            </div>
            <div className="w-1/3">
              <FaqTableContainer>
                <FaqTableBox>
                  <p>Cash</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱557</p>
                  <p>₱1236</p>
                </FaqTableBox>
              </FaqTableContainer>
            </div>
            <div className="w-1/3">
              <FaqTableContainer>
                <FaqTableBox>
                  <p>Insurance</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱336</p>
                  <p>₱557</p>
                  <p>₱1545</p>
                </FaqTableBox>
              </FaqTableContainer>
            </div>
          </div>
          <p>NOTE: Charging based on PER DIAGNOSIS per treatment.</p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Process',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>Charging</p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>Proceed to Rehab Medicine to get a charge slip</li>
            <li>
              Settle payment at the cashier located at Renal Unit or Eye
              Institute (5th floor Hospital Building) until 5 pm.
              <br />
              Payments after 5 pm will be settled at Billing Section Upper
              Ground
            </li>
          </ul>
          <p>Certificate of Attendance</p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              Certificate of attendance will be given upon the request of the
              patient after he/she finishes the therapy sessions required by the
              Rehab Doctors.
            </li>
            <li>
              A Medical Certificate is available upon request of the patient,
              through the rehab doctor.
            </li>
          </ul>
          <p>Scheduling for Treatment</p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              After consultation, the patient will then be recommended for
              therapy. The patient will now schedule through the unit assistant
              for future therapy sessions, subject to schedule availability.
              This is listed/noted on their personal appointment booklet
            </li>
            <li>
              Patients are encouraged to arrive at least 30 minutes before their
              scheduled therapy time to process billing etc.
            </li>
            <li>
              In the event a patient is late, the patient has the option to
              continue therapy however at a shortened time or advised for
              re-scheduling. No extension to the next hour is allowed.
            </li>
            <li>
              In the event a patient wants to cancel or reschedule, the patient
              must inform rehab as soon as possible. Contact numbers are
              available in their appointment booklet.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Accredited Insurance (as of Jan 2025)',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <p>
            Please call Rehab Medicine to ensure updated insurance coverage.
          </p>
          <ul className="faq-list-ul faq-flex-gap">
            <li>Benlife</li>
            <li>Carehealthplus</li>
            <li>Cocolife</li>
            <li>Eastwest</li>
            <li>Etiqa/Asianlife</li>
            <li>Flexicare</li>
            <li>Generali</li>
            <li>Getwell</li>
            <li>HMI</li>
            <li>HPPI</li>
            <li>I-Care</li>
            <li>Intellicare</li>
            <li>Kaiser</li>
            <li>Life & Health</li>
            <li>Maxicare</li>
            <li>Medasia</li>
            <li>Medicard</li>
            <li>Medocare</li>
            <li>One Coop</li>
            <li>Pacific Cross</li>
            <li>Philcare</li>
            <li>Valucare</li>
            <li>Wellcare</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Other FAQs',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            Comfortable workout clothing or loose-fitting clothes as well as
            sneakers or rubber shoes are best. Clothing that allows you to
            expose the skin in the area being treated is preferred, but not
            required
          </li>
          <li>
            CHHM Rehabilitation Medicine is currently affiliated with
            educational institutions, thus interns will be rotating and
            shadowing physical and occupational therapists. They are guided by
            their respective clinical instructors and are monitored by our
            therapist
          </li>
        </ul>
      </FaqContainer>
    ),
  },
]

export default RehabilitationMedicineSection
