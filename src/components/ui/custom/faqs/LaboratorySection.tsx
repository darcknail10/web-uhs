/*
 * Created Date: May 30th 2025, 10:00:00 am
 * Author: <JC Gutierrez> (jcgutierrez@yondu.com)
 * Last Modified:
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React from 'react'
import FaqContainer from '@/components/layouts/faqs/FaqContainer'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../table'

import BranchTable from './tables/BranchTable'

const branchInforHeader = ['Branch', 'Contact #', 'Operating Hours', 'Location']
const branchInformationData = [
  {
    branch: 'CEBU',
    contact: [
      { value: 'Receiving: 75102', align: 'left' as const },
      { value: 'PTTS: 75103', align: 'left' as const },
      { value: 'Releasing: 75147', align: 'left' as const },
      { value: 'Histopathology: 75165', align: 'left' as const },
      { value: '' },

      { value: 'Blood Bank: 75101 | 76237', align: 'left' as const },
      {
        value: 'Networking: 0968-872-6317 / local no. 75133',
        align: 'left' as const,
      },
      { value: '' },

      { value: 'OIC phone and email:', align: 'left' as const },
      { value: '75106', align: 'left' as const },
      { value: '09688721373', align: 'left' as const },
      { value: '' },

      {
        value: 'chhc_laboratory_@chonghua.com.ph',
        className: 'text-blue-600',
      },
    ],
    hours: [
      'Main Laboratory',
      '24/7',
      '',
      'Histopathology Office Hours',
      'Mon-Fri: 7AM - 5PM',
      'Sat: 7AM - 3PM',
    ],
    location: 'Building C, Ground Floor',
  },
  {
    branch: 'MANDAUE',
    contact: [
      { value: 'Receiving/Releasing: 82100', align: 'left' as const },
      { value: 'Histopathology: 8269', align: 'left' as const },
      { value: 'Blood Bank: 8247 / 0968-859-0770', align: 'left' as const },
      { value: 'Lab Service Phone: 0968-860-6783', align: 'left' as const },
      { value: '' },
      { value: 'chhm_laboratory_@chonghua.com.ph', className: 'text-blue-600' },
    ],
    hours: [
      'Main Laboratory',
      '24/7',
      '',
      'Histopathology Office Hours',
      'Mon-Fri: 7AM - 5PM',
      'Sat: 6AM - 2PM',
    ],
    location: 'Upper Ground Floor, Hospital Lobby',
  },
]

const LaboratorySection: FaqType[] = [
  {
    topic: 'Branch Information',
    content: (
      <BranchTable header={branchInforHeader} data={branchInformationData} />
    ),
  },

  {
    topic: '1. What services do you offer?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <div className="faq-flex-nogap">
            <p>
              Our Laboratory Department offers a comprehensive range of services
              through the following units:
            </p>
            <ul className="faq-list-ul faq-flex-nogap">
              <ul className="faq-list-ul faq-flex-nogap">
                <li>Clinical Chemistry</li>
                <li>Immunology-Serology</li>
                <li>Microbiology</li>
                <li>Clinical Microscopy</li>
                <li>Hematology</li>
                <li>Blood Bank</li>
                <li>Histopathology</li>
                <li>Molecular Pathology</li>
                <li>PCR/Networking</li>
              </ul>
            </ul>
          </div>

          <div className="faq-flex-gap">
            <p>In addition to our in-facility services, we also provide:</p>
            <ul className="faq-list-ul faq-flex-nogap">
              <li>Drive-thru services</li>
              <ul className="faq-list-ul faq-flex-nogap">
                <li>
                  <span className="font-bold">Drive-thru services</span> at
                  Chong Hua Medical Mall, Upper Ground Floor. You may or may not
                  pre-register via our portal. Our drive-thru is open
                  Monday-Saturday, 6 AM-2 PM.
                </li>
              </ul>

              <li>Home Service</li>
              <ul className="faq-list-ul faq-flex-nogap">
                <li>
                  Health on Wheels care of Chong Hua Medical Mall (please see
                  attached poster and memo for details)
                </li>
              </ul>
            </ul>
          </div>

          <div className="faq-flex-gap">
            <p className="text-center font-bold underline">
              CHONG HUA HEALTH ON WHEELS Frequently Asked Questions (FAQs)
            </p>

            <ul className="faq-list-ul faq-flex-nogap">
              <li>
                <span className="font-bold">
                  What is Chong Hua Hospital Health on Wheels?
                </span>
              </li>
              <p>
                Chong Hua Hospital Health on Wheels allows you to experience
                hospital-quality lab testing from the comfort of your home. Our
                certified professionals bring advanced laboratory services
                directly to you, providing fast, accurate, and reliable results
                without the need for travel, ensuring convenience, precision,
                and expert care at your doorstep.
              </p>
            </ul>

            <ul className="faq-list-ul faq-flex-nogap">
              <li>
                <span className="font-bold">
                  Who can avail of these services?
                </span>
              </li>
              <p>
                Our mobile care services are available to anyone requiring
                medical care at home, including:
              </p>
              <ul className="ml-6 list-disc">
                <li>
                  Busy individuals who find it challenging to visit the hospital
                </li>
                <li>Seniors or individuals with mobility challenges</li>
                <li>Parents with young children</li>
                <li>Immunocompromised patients aiming to minimize exposure</li>
                <li>
                  Anyone in need of routine tests, diagnostics, or consultations
                </li>
              </ul>
            </ul>

            <ul className="faq-list-ul faq-flex-nogap">
              <li>
                <span className="font-bold">How to avail the service?</span>
              </li>
              <ol>
                <ul className="list-[square] pl-6">
                  <li>
                    <span className="font-bold">{'Book an Appointment '}</span>–
                    Call
                    <span className="font-bold"> 0968 867 6515 </span>
                    for inquiries and bookings
                  </li>
                  <li>
                    <span className="font-bold">
                      {'Laboratory Service at Home '}
                    </span>
                    – Our medical professionals will visit your home to conduct
                    the necessary tests.
                  </li>
                  <li>
                    <span className="font-bold">
                      {'Get Your Results Online '}
                    </span>
                    – Access your test results conveniently through our online
                    platform or via email.
                  </li>
                </ul>
              </ol>
            </ul>

            <ul className="faq-list-ul faq-flex-nogap">
              <li>
                <span className="font-bold">
                  What is the Schedule of the Chong Hua Health on Wheels
                  program?
                </span>
              </li>
              <p className="font-bold">6:00AM – 2:00PM ꞁ Monday to Saturday</p>
              <p className="italic">
                NOTE: Schedules received after 2:00 PM will be processed on the
                next available service day.
              </p>
            </ul>

            <ul className="faq-list-ul faq-flex-gap">
              <li>
                <span className="font-bold">
                  What are the area coverage and transportation fees for Chong
                  Hua on Wheels?
                </span>
              </li>

              <div className="faq-flex-gap">
                <p>
                  Areas within a 10KM radius from Chong Hua Medical Mall –
                  P1,000.00
                </p>

                <ol className="faq-list-ul faq-flex-nogap">
                  <li>
                    <span className="font-bold">Cebu City: </span>
                    Labangon, Calamba, Sambag 1 & 2, Ramos, Capitol, Guadalupe,
                    Kamputhaw, Punta Princesa, Tisa, Basak-San Nicolas,
                    Mambaling, Taboan, Pasil, Suba, Ermita, San Roque, downtown
                    areas, Lahug, Apas, Lorega, Carreta, Hipodromo, Port Areas,
                    Mabolo, Kasambagan, Pardo, Inayawan, Bulacao, Banilad,
                    Talamban, Busay
                  </li>
                  <li>
                    <span className="font-bold">Mandaue City - North: </span>
                    Subangdaku to Guizo; Centro to Umapad
                  </li>
                </ol>

                <p>
                  Areas beyond 10KM but within a 20KM radius from Chong Hua
                  Medical Mall – P1,500.00
                </p>

                <ol className="faq-list-ul faq-flex-nogap">
                  <li>
                    <span className="font-bold">Cebu City: </span>
                    Pit-os, Babag, Taptap, neighboring barangays in the TCH
                    area; Binaliw, Agsungot, Guba, Adlawon, Sirao
                  </li>
                  <li>
                    <span className="font-bold">Mandaue City - South: </span>
                    Maguikay to Jagobiao; Paknaan, Tabok, to Cabancalan
                  </li>
                  <li>
                    <span className="font-bold">Metro Cebu North: </span>
                    Consolacion, Liloan
                  </li>
                  <li>
                    <span className="font-bold">Metro Cebu East: </span>
                    Lapu-Lapu City, Cordova
                  </li>
                  <li>
                    <span className="font-bold">Metro Cebu South: </span>
                    Talisay City, Minglanilla
                  </li>
                </ol>
              </div>
            </ul>

            <ul className="faq-list-ul faq-flex-gap">
              <li>
                <span className="font-bold">Networking</span>
              </li>

              <div className="faq-flex-gap">
                <ul className="faq-list-ul faq-flex-nogap">
                  <li>
                    We facilitate networking of Laboratory Exams to St Luke’s
                    Medical Center (SLMC), National Kidney Transplant Institute
                    (NKTI) and UP-NIH
                  </li>
                  <li>
                    Patient can contact the networking assigned staff at this
                    number
                    <ul className="ml-6 list-disc">
                      <li>
                        Monday to Thursday (6AM to 2PM only) - 0968-872-6317 or
                        local no. 75133
                      </li>
                    </ul>
                  </li>
                  <li>
                    You may visit/approach/contact Laboratory Networking
                    Assignee to inquire what tests do we network to SLMC, NKTI
                    and UP-NIH.
                  </li>
                </ul>
              </div>
            </ul>
          </div>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '2. What diagnostic procedures do you offer?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <ul className="faq-nested-list-ul">
            <li>
              <p>COVID Related</p>
              <Table className="border rounded-lg shadow-md text-center mt-4">
                <TableHeader>
                  <TableRow>
                    <TableHead className=" font-semibold text-center">
                      Test Name
                    </TableHead>
                    <TableHead className=" font-semibold text-center">
                      PRICE
                    </TableHead>
                    <TableHead className=" font-semibold text-center">
                      TURN AROUND TIME
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>COVID-19 Sansure RT-PCR</TableCell>
                    <TableCell>3,360</TableCell>
                    <TableCell>
                      <div>Batch running (once a day)</div>
                      <div>Cut off: 10AM</div>
                      <div>Result: 6PM same day</div>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Cartridge RT-PCR</TableCell>
                    <TableCell>4,921</TableCell>
                    <TableCell>4-6 hours</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Rapid Antigen Test</TableCell>
                    <TableCell>660</TableCell>
                    <TableCell>Within 2 hours</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Biofire Respiratory Panel 2.1</TableCell>
                    <TableCell>10,000</TableCell>
                    <TableCell>2-3 hours</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Maglumi 2019 NCOV IgG</TableCell>
                    <TableCell>3,600</TableCell>
                    <TableCell>4-5 hours</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Maglumi 2019 NCOV IgM</TableCell>
                    <TableCell>3,600</TableCell>
                    <TableCell>4-5 hours</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </li>
          </ul>

          <p>
            <b>Disclaimer:</b> Pricing is subject to change. For clarifications,
            please contact the unit directly. The updated information in the
            Billing Section takes precedence in case of discrepancies.
          </p>

          <ul className="faq-nested-list-ul faq-flex-gap">
            <li>
              <p className="font-bold">DRUG TESTING</p>
              <ul>
                <ul>
                  Drug Testing equivalent terms and price in HIS:
                  <ul className="ml-6 list-disc">
                    <li>
                      METHAMPHETAMINE/TETRAHYDROCANNABINOL (MET/THC) – 279
                    </li>
                    <li>COLLECTION & PROCESSING FEE – 108</li>
                  </ul>
                </ul>
              </ul>
            </li>
            <li>
              <div className="flex flex-col no-gap">
                <p>Pap smear</p>
                This can be performed by an OB-GYNE in their clinic or at our
                OPD Unit. If you choose the OPD Unit, please follow these steps:
                <ul className="ml-6 ">
                  <ol className="list-none">
                    <li>
                      (1) Proceed to the laboratory for charging. A charge slip
                      will be given to you. Once you have the charge slip,
                      proceed to billing.
                    </li>
                    <li>
                      (2) At the Billing dept., present your charge slip and pay
                      for the procedure. Once you have the official receipt,
                      proceed to the Histopathology unit.
                    </li>
                    <li>
                      (3) At the Histopathology unit, present your Official
                      Receipt in order to claim your pap smear kit. Once you
                      have the kit, proceed to OPD.
                    </li>
                    <li>
                      (4) Proceed to the OPD unit and inform the staff of your
                      procedure. If no slot is available, you will be informed
                      of the next schedule.
                    </li>
                    <li>
                      <div>
                        (5) After the procedure, bring your kit (specimen) back
                        to the Histopath Unit.
                      </div>
                      <div>
                        Note: Results are available 7 working days after
                        submission and must be picked up as they are not
                        available on the Patient Portal.
                      </div>
                    </li>
                  </ol>
                </ul>
              </div>
            </li>
          </ul>
          <p className="mt-4">
            Brochure updated as of:{' '}
            <span className="font-bold underline">03/05/2025</span>
          </p>

          <div className="border border-gray-900">
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">CHEMOTHERAPY PANEL I</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Bilirubin, Total</p>
                <p>SGOT/AST</p>
                <p>SGPT/ALT</p>
                <p>Creatinine, Serum</p>
              </div>

              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 1,524.25</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">CHEMOTHERAPY PANEL 2 </p>
                <p>Complete Blood Count (CBC)</p>
                <p>Bilirubin, Total </p>
                <p>SGOT/AST</p>
                <p>SGPT/ALT</p>
                <p>Creatinine, Serum</p>
                <p>Calcium, lonized</p>
                <p>Potassium, Serum</p>
                <p>Sodium, Serum</p>
              </div>

              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 3,249.40</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">CARDIAC INJURY PANEL A</p>
                <p>CPK-MB or CK-MB</p>
                <p>Troponin-1 (Quantitative)</p>
              </div>

              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 3,302.25</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>

            <hr className="border-t border-gray-900" />
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">CARDIAC INJURY PANEL B</p>
                <p>CPK-MB or CK-MB</p>
                <p>Creatinine Phosphokinase (CPK or CK), Total</p>
                <p>Lactate Dehydrogenase (LDH)</p>
                <p>SGOT/AST</p>
                <p>Troponin-1 (Quantitative)</p>
                <p>Urea Nitrogen (BUN)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 5,072.90</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">FERTILITY PANEL (FEMALE)</p>
                <p>Follicle Stimulating Hormone (FSH)</p>
                <p>Estradiol</p>
                <p>Luteinizing Hormone (LH)</p>
                <p>Prolactin, EIA</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 4,755.10</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(M,W,F)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">FERTILITY PANEL 2 (FEMALE)</p>
                <p>Progesterone</p>
                <p>Testosterone</p>
                <p>Prolactin</p>
                <p>Luteinizing Hormone (LH)</p>
                <p>Follicle Stimulating Hormone (FSH)</p>
                <p>Estradiol</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 8,916.25</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(M,W,F)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">FERTILITY PANEL (MALE)</p>
                <p>Follicle Stimulating Hormone (FSH)</p>
                <p>Luteinizing Hormone (LH)</p>
                <p>Prolactin</p>
                <p>Testosterone</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 6,770.40</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(M,W,F)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">MENOPAUSE PANEL</p>
                <p>Follicle Stimulating Hormone (FSH)</p>
                <p>Estradiol</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 2,191.00</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(M,W,F)</p>
              </div>
            </div>

            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">THROMBOEMBOLIC PROFILE</p>
                <p>Troponin-1 (Quantitative)</p>
                <p>D-Dimer</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 3,418.45</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">ELECTROLYTE PANEL</p>
                <p>Carbon Dioxide Combining Power</p>
                <p>Chloride, Serum</p>
                <p>Potassium, Serum</p>
                <p>Sodium, Serum</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 1,996.75</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">PRE-DIALYSIS SCREENING PANEL</p>
                <p>Immune-Antibody Titer</p>
                <p>Antibody to HBsAg, EIA</p>
                <p>Antibody to Hepatitis C, EIA (Quantitative)</p>
                <p>HBsAg (Quantitative)</p>
                <p>Antibody to Hepatitis B Core Antigen, EIA</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 5,049.80</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">DIALYSIS PANEL</p>
                <p>Uric Acid, Serum</p>
                <p>SGOT/AST</p>
                <p>Calcium, Total</p>
                <p>Phosphatase, Alkaline</p>
                <p>Albumin, Serum</p>
                <p>Urea Nitrogen (BUN)</p>
                <p>Sodium, Serum</p>
                <p>Potassium, Serum</p>
                <p>Phosphorous, Inorganic</p>
                <p>Glucose Fasting</p>
                <p>Creatinine, Serum</p>
                <p>Chloride, Serum</p>
                <p>Carbon Dioxide Combining Power</p>
                <p>Cholesterol Total</p>
                <p>Complete Blood Count</p>
                <p>HBSAG (Quantitative)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 6,426.00</p>
                <p className="italic">*6-8 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">IRON STUDIES PACKAGE</p>
                <p>Iron & Unsaturated Iron Binding Capacity</p>
                <p>Ferritin (HCA, HD)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php P1,786.75</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">TRIPLE SCREEN PANEL</p>
                <p>AFP (Liver, Germ Cell Tumors)</p>
                <p>BHCG, Serum (Trophoblastic, Teratogenic)</p>
                <p>Estradiol</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php P3,710.88</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">NAT SCREENING PANEL </p>
                <p> HIV RNA</p>
                <p> HCV RNA</p>
                <p> HBV DNA</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php P4,326.00</p>
              </div>
            </div>

            <hr className="border-t border-gray-900" />
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">EXECUTIVE PANEL A JUNIOR</p>
                <p>Albumin, Serum</p>
                <p>Bilirubin, Direct &amp; Indirect</p>
                <p>Calcium, Total</p>
                <p>Cholesterol, Total</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Phosphatase, Alkaline</p>
                <p>Phosphorous, Inorganic</p>
                <p>SGOT/AST</p>
                <p>Triglycerides</p>
                <p>Uric Acid, Serum</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Stool Exam</p>
                <p>Urinalysis</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 4,052.30</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">EXECUTIVE PANEL B</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Occult Blood (Anti Human Globin)</p>
                <p>Urinalysis</p>
                <p>Bilirubin, Total</p>
                <p>Calcium, Total</p>
                <p>Cholesterol, Total</p>
                <p>Cholesterol HDL (Alpha Lipoprotein)</p>
                <p>Cholesterol LDL (Beta Lipoprotein)</p>
                <p>Cholesterol VLDL (Prebeta Lipoprotein)</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Gamma Glutamyl Transpeptidase (GGT)</p>
                <p>Glycosylated Hemoglobin (HBA1c)</p>
                <p>Urea Nitrogen (BUN)</p>
                <p>Lactate Dehydrogenase (LDH)</p>
                <p>Phosphatase, Alkaline</p>
                <p>Phosphorous, Inorganic</p>
                <p>Protein, Total w/ A/G ratio</p>
                <p>SGOT/AST</p>
                <p>SGPT/ALT</p>
                <p>Triglycerides</p>
                <p>Uric Acid, Serum (BUA)</p>
                <p>Sodium, Serum</p>
                <p>Potassium, Serum</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 7,348.80</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">EXECUTIVE PANEL C</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Occult Blood (Anti Human Globin)</p>
                <p>Urinalysis</p>
                <p>Bilirubin, Total</p>
                <p>Calcium, Total</p>
                <p>Cholesterol, Total</p>
                <p>Cholesterol HDL (Alpha Lipoprotein)</p>
                <p>Cholesterol LDL (Beta Lipoprotein)</p>
                <p>Cholesterol VLDL (Prebeta Lipoprotein)</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Gamma Glutamyl Transpeptidase (GGT)</p>
                <p>Glycosylated Hemoglobin (HBA1c)</p>
                <p>Urea Nitrogen (BUN)</p>
                <p>Lactate Dehydrogenase (LDH)</p>
                <p>Phosphatase, Alkaline</p>
                <p>Phosphorous, Inorganic</p>
                <p>Potassium, Serum</p>
                <p>Protein, Total w/ A/G ratio</p>
                <p>SGOT/AST</p>
                <p>SGPT/ALT</p>
                <p>Sodium, Serum</p>
                <p>Triglycerides</p>
                <p>Uric Acid, Serum (BUA)</p>
                <p>HBsAg (Quantitative)</p>
                <p>PSA Total</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 9,712.80</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">EXECUTIVE PANEL D / DIABETIC PANEL</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Micro-Albumin Creatinine Ratio (Urine)</p>
                <p>Urinalysis</p>
                <p>Cholesterol, Total</p>
                <p>Cholesterol HDL (Alpha Lipoprotein)</p>
                <p>Cholesterol LDL (Beta Lipoprotein)</p>
                <p>Cholesterol VLDL (Prebeta Lipoprotein)</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Glucose 2 hrs. Post Prandial Test</p>
                <p>Glycosylated Hemoglobin (HBA1C)</p>
                <p>SGPT/ALT</p>
                <p>Triglycerides</p>
                <p>Urea Nitrogen</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 4,914.18</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">LIVER PROFILE</p>
                <p>Bilirubin, Total, Direct and Indirect</p>
                <p>Gamma Glutamyl Transpeptidase (GGT)</p>
                <p>Phosphatase, Alkaline</p>
                <p>Protein, Total with A/G ratio</p>
                <p>SGPT/ALT</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 1,952.05</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">STI PANEL 1</p>
                <p>HbsAg (Quantitative)</p>
                <p>Immune Antibody Titer (Patient Informed Consent Required)</p>
                <p>Antibody to Hepatitis C (Quantitative)</p>
                <p>Treponema Pallidum Immunofluorescence</p>
                <p>HSV 1 IgG</p>
                <p>HSV 2 IgG</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 9,589.80</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
                <p className="italic">(Every Wednesday &amp; Saturday)</p>
                <p className="italic">(Cut off 9:00am)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">INFLAMMATORY MARKER PACKAGE</p>
                <p>Lactic Dehydrogenase (LDH)</p>
                <p>D-dimer</p>
                <p>CRP HS (Quantitative)</p>
                <p>Procalcitonin</p>
                <p>Ferritin (HCA, HD)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 7,848.00</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">HEPATITIS PROFILE 2</p>
                <p>Antibody to HBE Antigen, EIA</p>
                <p>Antibody to HBsAg, EIA</p>
                <p>Antibody to Hepatitis C, EIA (Quantitative)</p>
                <p>HBE Antigen</p>
                <p>HBsAg (Quantitative)</p>
                <p>Antibody to Hepatitis B core Antigen, EIA</p>
                <p>IgM Antibody to Hepatitis A, EIA</p>
                <p>IgM Antibody to HBcore, EIA</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 7,206.15</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">THYROID PANEL 1</p>
                <p>Free T3</p>
                <p>Free T4</p>
                <p>T3 (Thyroxine)</p>
                <p>T4</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 3,347.05</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">THYROID PANEL 2</p>
                <p>Free T3</p>
                <p>Free T4</p>
                <p>T3 (Thyroxine)</p>
                <p>T4</p>
                <p>HTSH</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 4,150.30</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">LIPID PROFILE</p>
                <p>Cholesterol, Total</p>
                <p>Cholesterol HDL (Alpha Lipoprotein)</p>
                <p>Cholesterol LDL (Beta Lipoprotein)</p>
                <p>Cholesterol VLDL (Prebeta Lipoprotein)</p>
                <p>Triglycerides</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 1,938.33</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">LUPUS PANEL (COMPREHENSIVE)</p>
                <p>Complete Blood Count</p>
                <p>Erythrocyte Sedimentation Rate (ESR)</p>
                <p>L.E. Prep.</p>
                <p>Micro-Albumin Creatinine Ratio (Urine)</p>
                <p>Anti-DsDNA (Immunofluorescence) IgG</p>
                <p>ANA (Immunofluorescence) with Dilution</p>
                <p>Anti-Cardiolipin IgG</p>
                <p>Anti-Cardiolipin IgM</p>
                <p>Anti-Sm</p>
                <p>Anti-RNP</p>
                <p>Anti-SSA</p>
                <p>Anti-SSB</p>
                <p>Anti-SCL</p>
                <p>Anti-JO-1</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 34,488.60</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Tuesday and Friday)</p>
                <p className="italic">(Cut off 9:00am)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">LE PANEL I (SLE)</p>
                <p>Anti-DsDNA (Immunofluorescence) IgG</p>
                <p>ANA (Immunofluorescence) with Dilution</p>
                <p>Anti-Sm</p>
                <p>Anti-RNP</p>
                <p>Anti-SSA</p>
                <p>Anti-SSB</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 25,675.50</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Tuesday and Friday)</p>
                <p className="italic">(Cut off 9:00am)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">
                  LE PANEL II (CONNECTIVE TISSUE DISEASES)
                </p>
                <p>Anti-DsDNA (Immunofluorescence) IgG</p>
                <p>ANA (Immunofluorescence) with Dilution</p>
                <p>Anti-Sm</p>
                <p>Anti-RNP</p>
                <p>Anti-SCL</p>
                <p>Anti-JO-1</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 25,058.50</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Tuesday and Friday)</p>
                <p className="italic">(Cut off 9:00am)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">PRE-ECLAMPSIA PANEL</p>
                <p>Creatinine, Serum</p>
                <p>Lactate Dehydrogenase (LDH)</p>
                <p>SGPT/ALT</p>
                <p>Uric Acid, Serum</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Urinalysis</p>
                <p>SGOT/AST</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 2,143.05</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">HEMOSTASIS PROFILE</p>
                <p>Bleeding Time (Simplate Method)</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Partial Thromboplastin Time (PTT/APTT)</p>
                <p>Prothrombin Time</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 2,079.58</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">STI PANEL 2</p>
                <p>HbsAg (Quantitative)</p>
                <p>Immune Antibody Titer (Patient Informed Consent Required)</p>
                <p>Antibody to Hepatitis C (Quantitative)</p>
                <p>Nat Screening</p>
                <p>Treponema Pallidum Immunofluorescence</p>
                <p>HSV 1 IgG</p>
                <p>HSV 2 IgG</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 12,087.60</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
                <p className="italic">(Every Wednesday &amp; Saturday)</p>
                <p className="italic">(Cut off 9:00am)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">STROKE THROMBOLYSIS PANEL</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Blood Typing (A, B, O &amp; RH)</p>
                <p>Prothrombin Time</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 1,334.55</p>
                <p className="italic">*6-8 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">CARDIAC RISK PANEL</p>
                <p>Cholesterol, Total</p>
                <p>Cholesterol HDL (Alpha Lipoprotein)</p>
                <p>Cholesterol LDL (Beta Lipoprotein)</p>
                <p>Cholesterol VLDL (Prebeta Lipoprotein)</p>
                <p>SGPT/ALT</p>
                <p>Triglycerides</p>
                <p>Phosphatase, Alkaline</p>
                <p>Uric Acid</p>
                <p>Urea Nitrogen (BUN)</p>
                <p>Insulin</p>
                <p>Glycosylated Hemoglobin (HBA1C)</p>
                <p>Creatinine</p>
                <p>SGOT/AST</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 5,132.40</p>
                <p className="italic">*10-12 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">AMENORRHEA/PITUITARY PANEL</p>
                <p>Follicle Stimulating Hormone (FSH)</p>
                <p>Luteinizing Hormone (LH)</p>
                <p>Prolactin</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 3,729.60</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(M,W,F)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">METABOLIC PANEL</p>
                <p>Bilirubin, Direct & Indirect</p>
                <p>Calcium, Total</p>
                <p>Carbon Dioxide Combining Power</p>
                <p>Chloride, Serum</p>
                <p>Cholesterol, Total</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, RBS</p>
                <p>Phosphatase, Alkaline</p>
                <p>Potassium, Serum</p>
                <p>Protein, Total with A/G ratio</p>
                <p>SGOT/AST</p>
                <p>SGPT/ALT</p>
                <p>Sodium, Serum</p>
                <p>Urea Nitrogen (BUN)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 4,856.90</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">RENAL PANEL</p>
                <p>Albumin, Serum</p>
                <p>Calcium, Total</p>
                <p>Carbon Dioxide Combining Power</p>
                <p>Chloride, Serum</p>
                <p>Cholesterol, Total</p>
                <p>Creatinine, Serum</p>
                <p>Glucose, Fasting</p>
                <p>Phosphorous, Inorganic</p>
                <p>Sodium, Serum</p>
                <p>Potassium, Serum</p>
                <p>Urea Nitrogen (BUN)</p>
                <p>Complete Blood Count (CBC)</p>
                <p>Micro-Albumin Creatinine Ratio (Urine)</p>
                <p>Urinalysis</p>
                <p>Antibody to Hepatitis C (Quantitative)</p>
                <p>HBsAg (Quantitative)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 7,181.35</p>
                <p className="italic">*6-8 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">RENAL QA PANEL</p>
                <p>Albumin, Serum</p>
                <p>Calcium, Total</p>
                <p>Creatinine, Serum</p>
                <p>Phosphorous, Inorganic</p>
                <p>Urea Nitrogen (BUN) Pre Hemodialysis</p>
                <p>Urea Nitrogen (BUN) Post Hemodialysis</p>
                <p>Complete Blood Count</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 2,103.90</p>
                <p className="italic">*6-8 hrs. Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">COMPREHENSIVE TUMOR MARKER PANEL</p>
                <p>AFP (Liver, Germ Cell Tumors)</p>
                <p>BHCG, Serum (Trophoblastic, Teratogenic)</p>
                <p>CA 125 II (Female GUT)</p>
                <p>CA 15-3 (Breast)</p>
                <p>CA 19-9 (Pancreas, GIT)</p>
                <p>Carcinoembryonic Antigen (CEA) (GIT, Breast, Lung)</p>
                <p>Free PSA</p>
                <p>PSA-Total</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 12,042.80</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />

            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">MEN&apos;S TUMOR MARKER PANEL</p>
                <p>AFP (Liver, Germ Cell Tumors)</p>
                <p>Carcinoembryonic Antigen (CEA) (GIT, Breast, Lung)</p>
                <p>CA 19-9 (Pancreas, GIT)</p>
                <p>Free PSA</p>
                <p>PSA-Total</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 7,614.25</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
            <hr className="border-t border-gray-900" />
            <div className="flex justify-between p-1">
              <div>
                <p className="font-bold">WOMEN&apos;S TUMOR MARKER PANEL</p>
                <p>AFP (Liver, Germ Cell Tumors)</p>
                <p>BHCG, Serum (Trophoblastic, Teratogenic)</p>
                <p>CA 125 II (Female GUT)</p>
                <p>CA 15-3 (Breast)</p>
                <p>CA 19-9 (Pancreas, GIT)</p>
                <p>Carcinoembryonic Antigen (CEA) (GIT, Breast, Lung)</p>
              </div>
              <div className="text-left self-start pr-8 w-40">
                <p className="font-bold">Php 9,051.70</p>
                <p className="italic">*Non-Fasting</p>
                <p className="italic">(Daily)</p>
              </div>
            </div>
          </div>

          <p>
            <span className="font-bold">Disclaimer: </span>For any
            clarifications regarding pricing, please contact the unit directly,
            as rates are subject to change without prior notice. In the event of
            any discrepancy, the updated information in the Billing Section
            shall take precedence.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. Do I need a written prescription?',
    content: (
      <FaqContainer>
        <p>
          Some laboratory tests require a written prescription and prior
          assessment from your attending physician. However, there are also
          tests that can be availed as per your preference without a
          prescription.
        </p>
      </FaqContainer>
    ),
  },
  {
    topic: '4. How to avail your services?',
    content: (
      <FaqContainer>
        <p>
          You can avail of our services via walk-in, on a first-come,
          first-served basis. Drive-thru patients are also welcome to walk in.
        </p>
      </FaqContainer>
    ),
  },
  {
    topic: '5. What is the standard turnaround time for laboratory results?',
    content: (
      <FaqContainer>
        <p>The turnaround time for results varies depending on the test:</p>
        <ul className="ml-6 list-disc">
          <li>
            Papsmear – Papsmear kit will be given to the patient. The patient
            may opt to have the procedure performed either at the OPD or at her
            OB Gyne&rsquo;s Clinic. The patient shall personally submit the kit
            with the specimen at the lab. The result is available 7 working days
            after the specimen is submitted.
          </li>
          <li>
            Bone Marrow biopsy – Results are released within 5-7 working days.
          </li>
          <li>
            2nd opinion tests – Cases wherein patients submit their
            samples/specimens for 2nd opinion. (e.g. procedures performed in
            other hospitals). Results are available within 5-7 working days.
          </li>
          <li>
            Peripheral Blood Smear Test – Results are available within 5-7
            working days.
          </li>
          <li>
            Frozen Section Biopsy – STAT procedure. Result is available after 30
            mins.
          </li>
          <li>Acid Fast Stain (luwa) – 4-5 hrs</li>
          <li>Blood Culture & Sensitivity – 3-5 days</li>
          <li>Chikungunya Antibody IGM – 4-5 hrs</li>
          <li>Complete Blood Count (CBC) – 2-3 hrs; if STAT, 30 mins-1 hour</li>
          <li>Creatinine Serum – 4-5 hrs; 1 hr for MRI/CT SCAN</li>
          <li>Dengue NSI Antigen (IGG, IGM, Antigen) – 4-5 hrs</li>
          <li>Fasting Blood Sugar – 4-5 hrs</li>
          <li>FBS with Lipid – 10-12 hrs</li>
          <li>Fecal Occult Blood Test – 2-3 hrs</li>
          <li>Fibrinogen level /Fibrinogen split products – 4-5 hrs</li>
          <li>GBS Screening (Group B Streptococcus) – 4-5 working days</li>
          <li>Glucose – 4-5 hrs.</li>
          <li>Gram Stain – 4-5 hrs</li>
          <li>Hepatitis profile – 4-5 hrs</li>
          <li>Histolytica II EIA – 4-5 hrs</li>
          <li>KOH Prep Fungus – 4-5 hrs</li>
          <li>Liver Profile – 4-5 hrs</li>
          <li>
            Lupus Panel (charged individually per test) – Dependent on the time
            each test is done. For more information, please contact the
            laboratory.
          </li>
          <li>
            Oral Glucose – dependent on Doctor&rsquo;s request. For more
            information, please contact the laboratory.
          </li>
          <li>ProBNP - 1 hr</li>
          <li>Procalcitonin – 4-5 hrs</li>
          <li>Prothrombin – 4-5 hrs</li>
          <li>APTT – 4-5 hrs</li>
          <li>Semen Analysis – 4-5 hrs</li>
          <li>Stool Exam – 2-3 hrs</li>
          <li>TSH/HTSH (Thyroid-stimulating hormone) TEST – 4-5 hrs</li>
          <li>Thyroid Panel – 4-5 hrs</li>
          <li>Troponin Quantitative – 1 hr</li>
          <li>Urinalysis – 2-3 hrs</li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: '6. How can I access my results?',
    content: (
      <FaqContainer>
        <ul className="faq-nested-list-ul faq-flex-gap">
          <li>
            You may view your result on our patient portal{' '}
            <a href="https://chi.chonghua.com.ph/" className="text-blue-800">
              https://chi.chonghua.com.ph/
            </a>
            . Please note that results for biopsy, HIV, and special exams are
            not available on the portal.
          </li>
          <li>
            <p>
              For pick-up of results, you will need to present the patient’s
              valid ID and official receipt.
            </p>
            If an authorized representative is claiming the results, they must
            present the following:
            <ul className="ml-6 list-disc">
              <li>Letter of Authorization from the patient</li>
              <li>Patient&rsquo;s Valid ID</li>
              <li>Official Receipt of the Laboratory Test</li>
              <li>Valid ID of authorized person to claim</li>
            </ul>
          </li>
          <li>
            If you are unable to pick up your result or if it is not available
            on the patient portal, we can email it to you provided that you
            completely fill out and submit the email consent form to{' '}
            <a
              href="mailto:chhc_laboratory_@chonghua.com.ph"
              className="text-blue-800">
              chhc_laboratory_@chonghua.com.ph
            </a>
            .
          </li>
        </ul>
      </FaqContainer>
    ),
  },
  {
    topic: '7. What are the preparations needed?',
    content: (
      <FaqContainer>
        <ul className="ml-6 list-disc">
          <li>Glucose Fasting/Fasting Blood Sugar (FBS): 6-8 hrs</li>
          <li>Lipid Profile: 10-12 hrs.</li>
          <li>FBS with Lipid Profile: 10-12 hours</li>
          <li>Iron Studies (Iron, UIBC, Ferritin): 10-12 hours</li>
          <li>Inorganic Phosphorous: 6-8 hours</li>
          <li>Ammonia: 6-8 hours</li>
          <li>Insulin: 6-8 hours</li>
        </ul>
        <p className="mt-2">
          *FASTING means no food and drinks allowed except water. Patients are
          still allowed to drink 1 or 2 glasses of water.
        </p>
      </FaqContainer>
    ),
  },
  {
    topic: '8. How to avail the services?',
    content: (
      <FaqContainer>
        <div className="faq-list-ul faq-flex-nogap">
          <p>Step 1:</p>
          <p>
            Proceed to the Reception Area and present your doctor’s
            prescription. You will then register and pay for your lab tests.
          </p>
          <p className="mt-4">Step 2:</p>
          <p>
            At the Main Lab, get a priority number and ask for further
            instructions from the laboratory clerks.
          </p>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '9. Do I need a Letter of Authorization (LOA) from my HMO for medical tests?',
    content: (
      <FaqContainer>
        <ul className="ml-6 faq-list-ul">
          <li>
            For certain tests, you will need to present an approved Letter of
            Authorization (LOA) from your insurance company.
          </li>
        </ul>
      </FaqContainer>
    ),
  },
]

export default LaboratorySection
