/*
 * Created Date: February 10th 2025, 11:26:05 am
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 24th 2025, 4:05:04 pm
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
    contact: ['Cashier/Billing (Main): 75139 | 75140'],
    hours: ['24/7'],
    location: 'GF Building A/B',
  },
  {
    branch: 'MANDAUE',
    contact: ['82220 / 82221'],
    hours: ['24/7'],
    location: 'UGF Hospital Bldg',
  },
]
const BillingSection: FaqType[] = [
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
    topic:
      '1. What are the official bank account details for Chong Hua Hospital payments?',
    content: (
      <FaqContainer>
        <div className="faq-flex-gap">
          <div>
            <p>
              For your convenience, here are the official bank accounts for
              payments to Chong Hua Hospital:
            </p>
          </div>

          <div className="faq-list-ul faq-flex-nogap">
            <p>ACCOUNT NAME: ASOCIACION BENEVOLA DE CEBU, INC</p>
            <p>METROBANK (MBTC)</p>
            <p>Acct. No. 0413-0050-6060-5</p>
            <p>Swift Code: MBTCPHMM</p>
            <p>Branch Name: Fuente Osmeña</p>
          </div>

          <div className="faq-list-ul faq-flex-nogap">
            <p>BDO Unibank, Inc. (BDO)</p>
            <p>Acct. No. 000-7700-3670-8</p>
            <p>Swift Code: BNORPHMM</p>
            <p>Branch Name: Cebu - Magallanes</p>
          </div>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '2. What payment methods are accepted at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            We offer several convenient payment methods to accommodate your
            needs:
          </p>
          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              <span className="font-bold">Credit Cards</span>: You can easily
              swipe your card at our terminal or make a payment online.
            </li>
            <li>
              <span className="font-bold">Checks</span>: We accept
              Manager&apos;s or Cashier&apos;s Checks, which are considered as
              good as cash. Please make checks payable to &quot;CHONG HUA
              HOSPITAL&quot;.
            </li>
            <li>
              <span className="font-bold">Bank Transfer</span>: Payments can be
              made via bank transfer to our account number or through online
              banking.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic: '3. Can I use my Insurance or HMO at Chong Hua Hospital?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            Yes, Chong Hua Hospital accepts both international insurance and
            local HMOs, subject to their accreditation and your specific
            coverage policies:
          </p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              International Insurance - If your international insurance is
              accredited with Chong Hua, the covered amount will be directly
              deducted from your bill. If your insurance is not accredited with
              us, we can advise you on the reimbursement process, or they may be
              able to find a local handler that is accredited with our hospital.
            </li>
            <li>
              Local HMO - You are welcome to use multiple HMOs (more than two)
              with a Letter of Authorization from each provider. Your coverage
              will depend on the HMO&apos;s calculations, and we can readily
              check if your specific HMO is on our accredited list.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '4. Does Chong Hua Hospital accept government assistance and discounts?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            Yes, Chong Hua Hospital proudly accepts various forms of government
            assistance and discounts:
          </p>

          <ul className="faq-list-ul faq-flex-gap">
            <li>
              We accept Letters of Authorization (LOA) from DSWD and PCSO.
            </li>
            <li>
              We also accept DOH MAIP and CHAMP, along with assistance from
              other government agencies on a case-by-case basis.
            </li>
            <li>
              PhilHealth coverage depends on the patient&apos;s final diagnosis.
              It can be availed for outpatients with minor operations or
              procedures. To avail of the PhilHealth discount, admission should
              be for at least 24 hours.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
  {
    topic:
      '5. Who can I contact for billing concerns or to send proof of payment?',
    content: (
      <FaqContainer>
        <div className="flex flex-col gap-4">
          <p>
            For any billing concerns while admitted, or for discharged patients
            and their significant others, please feel free to send an email to:
          </p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              {'Chong Hua Mandaue: '}
              <span className="text-blue-600">
                chhm_billing@chonghua.com.ph
              </span>
            </li>
            <li>
              {'Chong Hua Fuente: '}
              <span className="text-blue-600">
                chhf_billing_@chonghua.com.ph
              </span>
            </li>
          </ul>

          <p>
            Outpatients who prefer to pay via bank transfer or credit card may
            send their proof of payment or payment slip to the respective email
            addresses above.
          </p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              {'Chong Hua Mandaue: '}
              <span className="text-blue-600">
                chhm_billing@chonghua.com.ph
              </span>
            </li>
            <li>
              {'Chong Hua Fuente: '}
              <span className="text-blue-600">
                chhf_billing_@chonghua.com.ph
              </span>
            </li>
          </ul>

          <p className="italic">Additional note on payments:</p>

          <ul className="faq-list-ul faq-flex-nogap">
            <li>
              Once your partial payment is confirmed by the Cashier, it will be
              posted to the patient&apos;s statement of account, which you can
              conveniently view in the ChI app.
            </li>
            <li>
              A scanned copy of the Official Receipt (OR) can be sent via email
              upon request once the partial payment is confirmed by the cashier.
              The original copy of the receipt is securely kept by the cashier
              and can be claimed in person at the cashier&apos;s office.
            </li>
          </ul>
        </div>
      </FaqContainer>
    ),
  },
]

export default BillingSection
