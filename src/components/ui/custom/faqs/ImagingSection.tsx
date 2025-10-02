/*
 * Created Date: February 8th 2025, 11:11:12 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 21st 2025, 8:59:28 am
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
} from '@/components/ui/table'

const branchInforHeader = [
  ['Branch'],
  ['Unit'],
  ['Contact #', 'CEBU: +32 255 8000', 'MANDAUE: +32 233 8000'],
  ['Operating Hours'],
  ['Location'],
]
const branchInformationData = [
  {
    branch: ['Cebu'],
    unit: ['Bone Densitometry'],
    contact: ['76121'],
    hours: ['Monday – Saturday', '7:00 AM - 4:00 PM'],
    location: ['GF Building A/B'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Bone Densitometry'],
    contact: ['8283', '8299'],
    hours: ['24 / 7'],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['Breast Ultrasound'],
    contact: ['76121'],
    hours: [
      'Mon: 9:00 AM - 11:00 AM',
      'Tue: 8:00 AM - 10:00 AM',
      'and 1:30 PM - 3:00 PM',
      'Wed: 9:00 AM- 11:00 AM',
      'Thu-Fri: 9:00 AM - 11:00 AM',
      'Sat: 2:00 PM - 3:00 PM',
    ],
    location: ['Ground A/B'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Breast Ultrasound'],
    contact: ['8283', '8299'],
    hours: [
      'Monday, Tuesday',
      'Thursday and Friday - 7:30AM - 2:00PM',
      'Wednesday - 9:00AM - 2:00PM',
      'Saturday - 9:00AM - 12:00NN',
    ],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['CT-Scan'],
    contact: ['75153', '75155'],
    hours: ['24 / 7'],
    location: ['GF Building C'],
  },
  {
    branch: ['Mandaue'],
    unit: ['CT-Scan'],
    contact: ['8283', '8299'],
    hours: ['24 / 7'],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['Interventional Radiology (IR) Suite'],
    contact: [
      '09912176654',
      '76149',
      'www.chhir.com',
      'www.ircebu.com',
      'chhir@me.com',
    ],
    hours: ['MONDAY TO FRIDAY: 8 AM - 5 PM', 'SATURDAY: 8 AM - 12 NN'],
    location: [''],
  },
  {
    branch: ['Mandaue'],
    unit: ['Interventional Radiology (IR) Suite'],
    contact: [
      '8299',
      '8283',
      'www.chhir.com',
      'www.ircebu.com',
      'chhir@me.com',
    ],
    hours: ['MONDAY TO FRIDAY: 8 AM - 5 PM', 'SATURDAY: 8 AM - 12 NN'],
    location: [''],
  },
  {
    branch: ['Cebu'],
    unit: ['Magnetic Resonance Imaging'],
    contact: [
      'BUILDING A/B',
      '76105',
      'mri_@chonghua.com.ph',
      'MRI Cebu Service Phone - 0968 872 6318',
      'BUILDING C',
      '75156',
    ],
    hours: [
      'Monday to Sunday - 24/7 for plain procedures',
      'Monday to Sunday 8am to 5pm - Contrast Procedure OPD',
      'Monday to Sunday 24/7 Contrast Procedures Admitted Patients',
    ],
    location: ['GF Buidling A/B'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Magnetic Resonance Imaging'],
    contact: ['8283', '8299'],
    hours: [
      'Monday to Sunday 24/7 Plain procedures',
      'Monday to Saturday 8am to 5pm Contrast Procedures OPD patients',
      'Monday to Sunday 24/7 Contrast Procedures Admitted patients',
    ],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['Mammography'],
    contact: ['76121'],
    hours: ['Monday - Saturday 7:00 AM - 4:00 PM'],
    location: ['Ground A/B'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Mammography'],
    contact: ['8283', '8299'],
    hours: ['Monday - Saturday 7:00 AM - 4:00 PM'],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['Nuclear Medicine Services'],
    contact: ['76137'],
    hours: ['Monday - Sunday 8:00 AM - 4:00 PM'],
    location: ['Ground A/B'],
  },
  {
    branch: ['Cebu'],
    unit: ['Ultrasound'],
    contact: ['77103', '77105'],
    hours: ['Monday - Friday 6:00 AM - 5:00 PM', 'Sat 6:00 AM - 12:00 NN'],
    location: ['Ground D'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Ultrasound'],
    contact: ['8283', '8299'],
    hours: ['Monday - Friday 6AM to 5PM', 'Saturday - 6AM to 12NN'],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['Women`s Health Center / TV'],
    contact: ['76121'],
    hours: ['Monday - Saturday 7:00 AM - 4:00 PM'],
    location: ['Ground A/B'],
  },
  {
    branch: ['Mandaue'],
    unit: ['Women`s Health Center / TV'],
    contact: ['8283', '8299'],
    hours: ['Monday - Saturday 7:00 AM - 4:00 PM'],
    location: ['UGF Hospital Bldg'],
  },
  {
    branch: ['Cebu'],
    unit: ['X-Ray'],
    contact: ['75219'],
    hours: ['24/7'],
    location: ['GF Building C - Routine Xrays 2F Building C'],
  },
  {
    branch: ['Mandaue'],
    unit: ['X-Ray'],
    contact: ['8299'],
    hours: ['24/7'],
    location: ['UGF Hospital Bldg'],
  },
]

const ImagingSection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <Table className="border rounded-lg shadow-md">
            <TableHeader>
              <TableRow>
                {branchInforHeader.map(headers => (
                  <TableHead className="align-top py-2" key={headers[0]}>
                    {headers.map(item => (
                      <p className="font-bold" key={item}>
                        {item}
                      </p>
                    ))}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {branchInformationData.map(data => (
                <TableRow key={data.branch[0]}>
                  <TableCell>
                    {data.branch.map(branch => (
                      <p key={branch}>{branch}</p>
                    ))}
                  </TableCell>
                  <TableCell>
                    {data.unit.map(unit => (
                      <p key={unit}>{unit}</p>
                    ))}
                  </TableCell>
                  <TableCell>
                    {data.contact.map(contact => (
                      <p key={contact}>{contact}</p>
                    ))}
                  </TableCell>
                  <TableCell>
                    {data.hours.map(hour => (
                      <p key={hour}>{hour}</p>
                    ))}
                  </TableCell>
                  <TableCell>
                    {data.location.map(loc => (
                      <p key={loc}>{loc}</p>
                    ))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Services',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4">
          <li>General Radiology (Diagnostic Xray)</li>
          <li>CT Scan (Computed Tomography Scan)</li>
          <li>MRI (Magnetic Resonance Imaging)</li>
          <li>General Ultrasound</li>
          <li>
            TVS (Trans Vaginal Sonography)
            <ul className="faq-sublist">
              <li>
                *Transrectal Ultrasound can be for a male patient and female
                patient. The specified type of procedure (for this case is TVS)
              </li>
              <li>
                ** Transrectal for men shall be performed in general ultrasound
                unit and is open from 6AM to 5PM on Mondays to Fridays and 6AM
                to 12 NN on Saturdays.
              </li>
              <li>
                ***Transrectal for women shall be performed in women’s health
                unit and is open from 7AM to 4PM on Mondays to Saturdays.
              </li>
            </ul>
          </li>
          <li>Breast Ultrasound</li>
          <li>Mammography</li>
          <li>
            Bone Mineral Densitometry (BMD/DXA) - The price would range between
            3786 to 4867. The result is after 24 hours.
          </li>
          <ul className="faq-sublist">
            <li>BMD Scan is NOT Nuclear Bone Scan (Nuclear Medicine)</li>
            <li>Total Body Scan is not Total Bone Scan</li>
            <li>Total Body Scan (BMD) is not Nuclear Bone Scan</li>
            <li>Bone Mineral Densitometry is not Bone Scan</li>
          </ul>
          <p>
            What is the basic difference between a BMD/DXA and Nuclear Bone
            Scan?
          </p>
          <p>BMD Scan/ DXA Scan</p>
          <ul className="faq-sublist">
            <li>
              Patient is exposed to a machine emitting low ionizing radiation
            </li>
            <li>Machine is emitting Ionizing Radiation</li>
          </ul>
          <p>Nuclear Bone Scan</p>
          <ul className="faq-sublist">
            <li>Patient is administered with a Radioactive Isotope</li>
            <li>Patient is emitting Ionizing Radiation</li>
            <li>
              For Clarifications, coordinate with your requesting Physician
            </li>
          </ul>
          <li>Nuclear Medicine</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Written Prescription',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            We may need to have a written prescription from your Attending
            Physician/Referring Physician/Requesting Physician for us to perform
            the correct site/correct procedure and safely/appropriately prepare
            the patient for the specific CT Procedure.
          </p>

          <div>
            <p>Specific to TVS:</p>
            <ul className="faq-list-ul">
              <li>
                If patient undergoes TVS for the FIRST TIME, written request is
                required
              </li>
              <li>
                If a patient already had a previous record of TVS in the unit,
                written request may no longer be required.
              </li>
            </ul>
          </div>

          <div>
            <p>
              Specific to MAMMOGRAPHY (UNILATERAL and BILATERAL) WITH
              TOMOSYNTHESIS:
            </p>
            <ul className="faq-list-ul">
              <li>
                For women 40 years old and above, written request may no longer
                be required.
              </li>
            </ul>
          </div>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Scheduling',
    content: (
      <div>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Breast Ultrasound</TableCell>
              <TableCell>By Appointment</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>CT-Scan</TableCell>
              <TableCell>
                Walk in except for Special/ Contrast Procedures
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Magnetic Resonance Imaging</TableCell>
              <TableCell>By appointment</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mammography</TableCell>
              <TableCell>
                <p>
                  Walk in except for Localization/Stereotactic Procedures
                  pertaining/related to Breast/Mammography:
                </p>
                <p>- BREAST CORE NEEDLE BIOPSY</p>
                <p>- BREAST FINE NEEDLE BIOPSY (CYST W/ USE OF UTZ MACHINE)</p>
                <p>- BREAST FINE NEEDLE BIOPSY (SMALL MASSES)</p>
                <p>- MAMMOGRAPHY GUIDED LOCALIZATION</p>
                <p>- ULTRASONOGRAPHY-GUIDED SURGICAL CLIP PLACEMENT</p>
                <p>- ULTRASOUND GUIDED MAMMO LOCALIZATION</p>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Nuclear Medicine Services</TableCell>
              <TableCell>By appointment</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Ultrasound</TableCell>
              <TableCell>
                <p>
                  Walk in; First Come, First Serve, except for CRANIAL
                  ULTRASOUND, MUSCULOSKELETAL ULTRASOUND ADULT and BIOPSY 1 -
                  ULTRASOUND GUIDED.
                </p>
                <br />
                <p>
                  Please note that for Musculoskeletal ultrasound - only CHH-
                  Mandaue will perform this procedure under Dr. David Yu.
                  Patients will be referred to CHH-Mandaue
                </p>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>{`Women's Health Center / TVS`}</TableCell>
              <TableCell>
                Walk In, first come first serve except for Special/ Contrast
                Procedures (such as Sonogram (HISSG and SISH))
                pertaining/related to TVS/Ob-Gyne: TRANSVAGINAL HYSTERO SAL
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>X-Ray</TableCell>
              <TableCell>
                <p>
                  Walk In, first come first serve, except for Special/Contrast
                  Procedures pertaining/related to Fluoroscopy Procedures
                </p>
                <p>- ANTEGRADE NEPHROSTOGRAM</p>
                <p>- ANTEGRADE PYELOGRAPHY X-RAY</p>
                <p>- BARIUM ENEMA X-RAY</p>
                <p>- CYSTOGRAM X-RAY</p>
                <p>- DISTAL COLONOGRAM</p>
                <p>- ESOPHAGOGRAM X-RAY</p>
                <p>- ESOPHAGOGRAM X-RAY MODIFIED</p>
                <p>- FISTULOGRAM</p>
                <p>- FLUOROSCOPY GUIDED SPECIAL PROCEDURE</p>
                <p>- HYSTEROSALPHINGOGRAM</p>
                <p>- HYSTEROSALPHINGOGRAM X-RAY</p>
                <p>- INTRAOPERATIVE CHOLANGIOGRAM</p>
                <p>- INTRAVENOUS PYELOGRAPHY X-RAY</p>
                <p>- MYELOGRAM X-RAY</p>
                <p>- PROXIMAL COLONOGRAM</p>
                <p>- RETROGRADE URETHORGAM</p>
                <p>- SHUNT SERIES (6VIEWS)</p>
                <p>- SIALOGRAM</p>
                <p>- SINOGRAM</p>
                <p>- SMALL BOWEL SERIES X-RAY</p>
                <p>- T-TUBE CHOLANGIOGRAM X-RAY</p>
                <p>- UPPER GI SERIES X-RAY</p>
                <p>- VOIDING CYSTOGRAM X-RAY</p>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Bone Densitometry</TableCell>
              <TableCell>Walk in</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>CT-Scan</TableCell>
              <TableCell>
                Walk in except for Special/ Contrast Procedures
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Magnetic Resonance Imaging</TableCell>
              <TableCell>By appointment</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    ),
  },
  {
    topic: 'Standard Turnaround Time',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4">
          <li>
            X-RAY - The result will be read and released within 24 hours after
            the procedure is done.
          </li>
          <li>Ultrasound: after 15mins – 30 minutes</li>
          <li>
            BREAST Ultrasound: 30 mins to 1 hr after the conduct of the
            procedure
          </li>
          <li>
            Scrotum / testes – 15 – 30 mins TAT. Available in-Patient Portal
          </li>
          <li>
            MRI - The official result will be released 24 hours after the
            procedure was performed
          </li>
          <li>
            GENERAL RADIOLOGY
            <ul className="faq-sublist">
              <li>Weekdays: the following day at 5PM</li>
              <li>Weekends: Monday at 5PM</li>
            </ul>
          </li>
          <li>
            Mammography - The result will be released after 1-2 working days.
          </li>
          <li>
            BONE SCAN: 15-20 mins after the scan or 24-48 hours if doctor is
            unavailable
          </li>
          <li>CARDIAC PROCEDURES - 24-48 hours after the procedure</li>
          <li>
            RENAL SCANS - 15 mins after the scan or 24-48 hours if doctor is
            unavailable
          </li>
          <li>
            HIDA SCAN - 15-20 mins after the scan or 24-48 hours if doctor is
            unavailable
          </li>
          <li>
            PARATHYROID SCAN - 15-20 mins after the scan or 24-48 hours if
            doctor is unavailable
          </li>
          <li>
            THYROID UPTAKE AND SCAN -15-20 mins after the scan or 24-48 hours if
            doctor is unavailable
          </li>
          <li>DEXA SCAN – 24 hours</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Access to Results',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4">
          <li>Results are available via Patient Portal</li>
          <li>
            XRAY - Patients can check the INTERPRETATION of xray result in the
            PATIENT PORTAL. The FILM (Printed Images) can be sought in the
            General Radiology Unit of Chong Hua Hospital (Fuente) or at
            Radiology Unit of Chong Hua Hospital Mandaue (to identify which site
            the patient had the x-ray taken).
          </li>
          <li>
            MRI and CT Scan image print out is already OK (available). If the
            patient (to bring CD or DVD) asks for a softcopy CD (MRI, CT scan)
            and Ultrasound (DVD) copy can be sought in the unit, this takes 5-10
            minutes burning of images. There is an added cost of 255 pesos.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Procedure Duration',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <ul className="faq-list-ul faq-flex-gap">
            <li>MRI</li>
          </ul>
          <p className="pl-5">
            If the patient is stable and cooperative and with comprehension, the
            procedure can be done in 30Mins. We allocate 1 hour for a patient of
            MRI Brain Plain due to factors that may relate to his/her
            condition/concerns during the actual procedure.
          </p>
          <p className="pl-5">
            Note: Not all MRI Patient have the same duration. The duration may
            be affected by several factors such motion, anxiety, etc. Each MRI
            procedure has its own duration of hour/hour; unique or specific
            based on the procedure and or type of patient.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: 'Preparations',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4 capitalize font-semibold">
          <li>
            GENERAL RADIOLOGY (DIAGNOSTIC XRAY)
            <ul className="faq-sublist">
              <li>
                Routine Diagnostic Xray Procedures - No preparation needed
              </li>
              <li>
                Barium and Iodinated Contrast – this may require specific
                patient preparation based on the patient&apos;s medical history
                and other related health conditions.
              </li>
              <li>
                All Female patients who suspect pregnancy and or pregnant are
                suggested to notify the Radiology staff. Please inform your
                Physician or technologist if you are pregnant.
              </li>
            </ul>
          </li>
          <li>
            CT SCAN/COMPUTED TOMOGRAPHY
            <ul className="faq-sublist">
              <li>
                Routine Plain CT Procedures - You may eat or drink anything
                before the procedure. No food restrictions.
              </li>
              <li>
                IV Contrast CT Procedures:
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    Creatinine Results (30 Days validity)
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Non- Abdomen Procedures - 4 Hours Fasting is needed/required
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Abdomen Contrast Procedures - 6 Hour Fasting is
                    needed/required
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Other patient preparation may be provided to the patient
                    through the Radiology Resident with the following medical
                    history
                    <div className="pl-5">
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Food Allergies
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Drug/Medication Allergies
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Bronchial Asthma
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal/Kidney Problems
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal Impairment
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal Surgery
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Diabetes Mellitus
                      </p>
                    </div>
                  </li>
                </ul>
              </li>
              <li>
                CT STENOGRAM of the GALL BLADDER or ABDOMEN-STONOGRAM in our HIS
                system.
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    Radiology is open 24/7 for this procedure
                  </li>
                  <li className="faq-ul-sub-sublist">
                    No appointment is needed
                  </li>
                  <li className="faq-ul-sub-sublist">No fasting required</li>
                  <li className="faq-ul-sub-sublist">
                    This procedure requires a full bladder (patient to bring a
                    liter of water).
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Bring one (1) Liter of bottled water. This needs to be
                    gradually taken (drink) until you fully feel the fullness of
                    your Urinary Bladder (not necessarily to consume 1 Liter)
                    prior to the procedure.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            MAGNETIC RESONANCE IMAGING
            <ul className="faq-sublist">
              <li>
                Routine Plain CT Procedures - You may eat or drink anything
                prior to the procedure. No food restrictions.
              </li>
              <li>
                IV Contrast CT Procedures:
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    Creatinine Results (30 Days validity)
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Non- Abdomen Procedures - 4 Hours Fasting is needed/required
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Abdomen Contrast Procedures - 6 Hour Fasting is
                    needed/required
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Other patient preparation may be provided to the patient
                    through the Radiology Resident with the following medical
                    history
                    <div className="pl-5">
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Food Allergies
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Drug/Medication Allergies
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Bronchial Asthma
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal/Kidney Problems
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal Impairment
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Renal Surgery
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Diabetes Mellitus
                      </p>
                    </div>
                  </li>
                  <li className="faq-ul-sub-sublist">
                    All Female patients who suspect pregnancy and pregnant are
                    suggested to notify the Radiology staff. Please inform your
                    Physician or technologist if you are pregnant or
                    breastfeeding.
                  </li>
                </ul>
              </li>
              <li>
                MRI Pelvis
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    Have a bowel movement before procedure
                  </li>
                  <li className="faq-ul-sub-sublist">4 hours fasting</li>
                  <li className="faq-ul-sub-sublist">
                    Avoid the following at least 1 day before procedure
                    <div className="pl-5">
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Dairy products
                      </p>
                      <p className="p-tab-space">- &nbsp;&nbsp;&nbsp;Beans</p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Carbonated drinks
                      </p>
                      <p className="p-tab-space">
                        - &nbsp;&nbsp;&nbsp;Alcoholic beverages
                      </p>
                      <p className="p-tab-space">- &nbsp;&nbsp;&nbsp;Wheat</p>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            GENERAL ULTRASOUND
            <ul className="faq-sublist">
              <li>
                Procedures requiring 6 Hours Fasting (No Food and No Water)
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">Whole Abdomen</li>
                  <li className="faq-ul-sub-sublist">Upper Abdomen</li>
                  <li className="faq-ul-sub-sublist">Hepatobiliary Tree</li>
                  <li className="faq-ul-sub-sublist">
                    Gallbladder - Patients with surgically removed gallbladder
                    do not need to go through 6 hours of fasting preparation
                  </li>
                </ul>
              </li>
              <li>
                Procedures requiring Full Bladder (Patient is advised to bring a
                Liter of Water)
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">Whole Abdomen</li>
                  <li className="faq-ul-sub-sublist">
                    KUB (Kidney, Ureters and Urinary Bladder)
                  </li>
                  <li className="faq-ul-sub-sublist">KUB and Lower Abdomen</li>
                  <li className="faq-ul-sub-sublist">KUB and Prostate</li>
                  <li className="faq-ul-sub-sublist">Prostate</li>
                  <li className="faq-ul-sub-sublist">Appendix</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            BONE MINERAL DENSITOMETRY
            <ul className="faq-sublist">
              <li>
                One day (24-hours) before the test:
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    No calcium supplement intake and a multivitamin containing
                    calcium
                  </li>
                  <li className="faq-ul-sub-sublist">
                    No dairy products, like milk and other milk products,
                    yogurt, cheese
                  </li>
                </ul>
              </li>
              <li>
                One week (7 days) before the test:
                <ul className="faq-sublist">
                  <li className="faq-ul-sub-sublist">
                    No barium enema, barium swallow, upper GI, IVP, CT scan, or
                    MRI with contrast
                  </li>
                  <li className="faq-ul-sub-sublist">
                    No bone scan procedure (Nuclear Medicine) immediately before
                    the test (it must be scheduled after BMD procedure, or BMD
                    may be done 24 hours after bone scan procedure)
                  </li>
                  <li className="faq-ul-sub-sublist">
                    No Holter monitoring on the same day of the procedure
                  </li>
                  <li className="faq-ul-sub-sublist">
                    Please inform your Physician or technologist if you are
                    pregnant or breastfeeding.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Mode of Payment',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4">
          <li>
            It can be processed either Cash-basis or Insurance. Cash Basis
            includes spot cash, Debit Card, Credit Card, etc.
          </li>
          <li>
            Insurance Basis may need to secure an LOA from your current
            Insurance Companies(HMO). The LOA is suggested/recommended to be
            secured ahead 2days ahead/prior to your Radiology procedure (either
            walk-in or scheduled). Kindly check the LOA of the following:
          </li>
        </ul>
        <ul className="flex flex-col gap-2 pt-2 pl-7">
          <li>
            ✔ The specific procedure matches with the Written Prescription
          </li>
          <li>✔ The site/location (CHH Cebu or CHH Mandaue)</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: 'Prices',
    content: (
      <FaqContainer>
        <ul className="faq-list-ul flex flex-col gap-4">
          <li>
            The case of health or health condition of the patient may be a
            factor for another type of preparation or any possible medications
            that will be advised to the patient. Advice and suggestion for the
            patient to really get in touch with Nuclear Medicine Unit)
          </li>
          <li>
            The price indicated in HIS / Pricelist is for the procedure only.
            Other items (such as contrast media and the supplies) may be
            included during final billing.
          </li>
          <li>
            The vial(s) needed for IV during CT SCAN / MRI needing CONTRAST may
            vary and dependent on the patient&apos;s weight (body mass)
          </li>
          <strong className="pl-5">
            If the patient weighs more than 70kg. We will need to add 1 Vial of
            contrast for the Contrast procedure (which will entail additional
            cost)
          </strong>
          <div className="flex flex-col">
            <p>
              IOPAMIRO 370 100ML VIAL
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3,922.45
            </p>
            <p>
              OPTIRAY VIAL 350 100ml
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4,550.00
            </p>
          </div>
          <li>
            Price Disclaimer: Please note that the price(s) given may change
            without prior notice. It only covers the price(s) for the procedure.
            There may be other items (such as supplies, medication, etc.) to be
            included in your final billing (after the patient / prescription is
            being assessed by the diagnostic in-charge). If there is a
            discrepancy in the given price(s), the updated information provided
            in the Billing Section will prevail. Thank you
          </li>
          <li>DEXA scan&apos;s price range is between 3786 to 4867.</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic:
      'Reading and Interpreting of CT Scan result taken from another hospital',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <ul className="faq-list-ul">
              <li>Accepts reading:</li>
            </ul>
            <ul className={'faq-ul-checklist'}>
              <li className="pl-10">
                ✔ In the context if the previous reading is to be compared with
                the current in CHH (to be done in CHH), Yes
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-1">
            <ul className="faq-list-ul">
              <li>
                Interpreting the CT Scan result taken from another hospital:
              </li>
            </ul>
            <ul className={'faq-ul-checklist'}>
              <li className="pl-10">
                ✔ In the context of 2nd opinion, that is to be consulted with
                his/her attending physician
              </li>
              <li className="pl-10">
                ✔ In the context of translating the &quot;external official
                results&quot;(from another hospital) into a new CT official
                result (under CHH).
              </li>
            </ul>
          </div>
        </div>
      </FaqContainer>
    ),
  },
]

export default ImagingSection
