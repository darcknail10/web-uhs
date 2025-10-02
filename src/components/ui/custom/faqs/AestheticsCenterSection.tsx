/*
 * Created Date: February 11th 2025, 2:19:00 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: February 11th 2025, 2:53:51 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import FaqContainer from '@/components/layouts/faqs/FaqContainer'
import FaqTableBox from '@/components/layouts/faqs/FaqTableBox'
import FaqTableContainer from '@/components/layouts/faqs/FaqTableContainer'

const AestheticsCenterSection: FaqType[] = [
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
              <p>81081</p>
              <p>chhm_aestheticcenter_@chonghua.com.ph</p>
              <p>09688589917</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Operation Hours</p>
              <div>
                <p>Mon - Fri</p>
                <p>8:00 AM - 4:00 PM</p>
              </div>
            </FaqTableBox>
            <FaqTableBox>
              <p>Location</p>
              <p>10F Medical Arts Bldg</p>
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
          <li>Acne and Acne scars treatment</li>
          <li>Anti – aging and facial care</li>
          <li>Botox Injection</li>
          <li>Treatment for Excessive Sweating</li>
          <li>Eyebag and Double Chin Reduction</li>
          <li>Face and Neck sculpting</li>
          <li>Intralesional Steroid Injection</li>
          <li>Non-Surgical Face Lift</li>
          <li>Permanent Hair Reduction</li>
          <li>Skin Resurfacing</li>
          <li>Skin Tags & Warts removal</li>
          <li>Skin Tightening</li>
          <li>Tattoo Removal</li>
          <li>Underarm Whitening</li>
          <li>Melasma/Freckles/Age Spots</li>
          <li>Varicose Veins Treatment or sclerotherapy</li>
          <li>Chemical Peel</li>
          <li>Keloid Hypertrophic Scar Treatment</li>
          <li>Facial Telangiectasia</li>
          <li>Facial Care Service</li>
          <li>Plastic Surgery</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Scheduling as of Jan 2025',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              The patient must be first consulted by the doctor affiliated with
              CHH Aesthetics Center. Then, the doctor will schedule the desired
              procedure.
            </li>
            <li>
              We highly recommend that the patient contact us through text at
              least a day before the visit so that the unit can send the patient
              the detailed schedule of the assigned doctor.
            </li>
            <li>
              Consultation is on a first-come, first-serve, walk-in basis only.
              No appointments.
            </li>
            <li>Consultation is priced at P735</li>
          </ul>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Monday</p>
              <p>Dr. Genivieve Seachon</p>
              <p>10:00 am - 1:00 pm</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Tuesday</p>
              <p>Dr. Divina Go (accepts 15 patients only)</p>
              <p>10:00 am - 1:00 pm</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Wednesday</p>
              <p>
                Dr. Hester Gail Lim-Bueser (accepts 10 patients, only 4 slots
                reserved for insurance patients)
              </p>
              <p>10:00 am - 12:00 noon</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Thursday</p>
              <p>Dr. Aileene Dumdum</p>
              <p>10:00 am - 1:00pm</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Friday</p>
              <p>Dr. Genivieve Seachon</p>
              <p>10:00 am - 1:00 pm</p>
            </FaqTableBox>
          </FaqTableContainer>
          <p>
            For inquiries regarding doctors&apos; schedules outside of CHH
            Aesthetics Center, the patient may contact their respective
            secretaries:
          </p>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Dr. Genivieve Seachon</p>
              <p>(0910) 653 2898</p>
              <p>(0968) 708 6269</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Divina Go</p>
              <p>(0915) 015 6271</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Hester Gail Lim-Bueser</p>
              <p>(0927) 215 5505</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Aileene Dumdum</p>
              <p>(0966) 216 7561</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Susan L Verallo</p>
              <p>(0966) 520 1926</p>
            </FaqTableBox>
          </FaqTableContainer>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'HMO Coverage as of Jan 2025',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-list-ul faq-flex-gap">
            <li>
              CHHM Aesthetics Center accepts insurance. However, there will be a
              facility fee of P225.00 per consult.
            </li>
            <li>
              For procedures, it is subject to HMO approval and coverage. The
              patient must call the Aesthetics Center first to check coverage
              for insurance.
            </li>
          </ul>
          <FaqTableContainer>
            <FaqTableBox>
              <p>Dr. Genivieve Seachon</p>
              <p>No insurance coverage</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Divina Go</p>
              <p>Generali, Medicard, Cocolife, Valu Care, Caritas and ETIQA</p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Hester Gail Lim-Bueser</p>
              <p>
                Intellicare, Avega, Maxicare, Generali, Cocolife, Inlife,
                Cooperative Health and Lacson & Lacson
              </p>
            </FaqTableBox>
            <FaqTableBox>
              <p>Dr. Aileene Dumdum</p>
              <p>Intellicare, Avega, Life and Health, HMI and Flexicare</p>
            </FaqTableBox>
          </FaqTableContainer>
          <ul className="faq-list-ul faq-flex-gap">
            <li>Please bring LOA and 1 Valid ID.</li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'For procedures',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            Please be advised that the Aesthetics Center may not be able to
            schedule a treatment immediately following your consultation, as our
            schedule is usually booked in advance by other patients.
          </li>
          <li>
            We highly recommend the patients come as early as possible since we
            might have multiple procedures on that day. Scheduled procedures for
            the day are still on a first-come first-served basis.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Other FAQs',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul faq-flex-gap">
          <li>
            Patients must consult with affiliated Aesthetics Center
            Dermatologists before any procedures
          </li>
          <li>Aesthetics Center offers a limited line of products for sale.</li>
          <li>
            Nurses and other staff cannot recommend treatment to patients.
          </li>
          <li>
            All procedures except for basic facials are performed by Board
            Certified Specialists Dermatologists
          </li>
          <li>
            For treatment sessions, the number of sessions will vary depending
            on your skin’s condition and its response to the treatment. Please
            talk to your doctor.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
]

export default AestheticsCenterSection
