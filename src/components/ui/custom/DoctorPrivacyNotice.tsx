/*
 * Created Date: June 30th 2025, 1:45:33 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 30th 2025, 2:43:46 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'
import CHHLogo from '@/components/ui/custom/CHHLogo'
import { PAGE_HEADER } from '@/utils/fixtures'

interface IDoctorPrivacyNoticeProps {
  isLogoCenter?: boolean
}

const DoctorPrivacyNotice: React.FC<IDoctorPrivacyNoticeProps> = ({
  isLogoCenter = false,
}: IDoctorPrivacyNoticeProps): ReactNode => (
  <div>
    <div className={clsx('flex w-full', { 'justify-center': isLogoCenter })}>
      <CHHLogo width={250} />
    </div>

    <h2 className="text-center">{PAGE_HEADER.TERMS_AND_CONDITIONS}</h2>

    <div className="flex flex-col gap-4 p-5 pb-10">
      <div>
        <p>DATA PRIVACY NOTICE</p>
        <p>
          The purpose of this page is to inform you of our policies regarding
          the collection, use, storage, disclosure, and disposal of personal
          information we receive from the users of this website.
        </p>
      </div>

      <p>
        Chong Hua Hospital is committed to ensuring that your personal
        information is protected and secured. Should we ask you to provide
        certain information, by which you can be identified you can be assured
        that it will only be used in accordance with the law and this Data
        Privacy Notice.
      </p>

      <p>We shall use your personal information to provide you services.</p>

      <p>
        For you to avail of our services, we may require you to submit personal
        information in order to process your online transactions, such as:
      </p>

      <ol className="pl-4 list-[lower-alpha]">
        <li>Full Name;</li>
        <li>Birth Date;</li>
        <li>Gender;</li>
        <li>Civil status;</li>
        <li>patient information, if applicable</li>
      </ol>

      <p>
        By using our site and availing of our services, you consent to the
        processing of your personal information in accordance with this Data
        Privacy Notice.
      </p>

      <p>
        We are committed to ensuring the safety and security of your personal
        information.
      </p>

      <p>
        Nevertheless, keep in mind that no method of transmission over the
        internet or method of electronic storage will guarantee full security.
        In order to prevent unauthorized access or disclosure, we have
        implemented physical, technical and organizational measures and
        procedures to safeguard the data we collect from you. While we use such
        means and methods to protect your personal data, we cannot guarantee its
        absolute security.
      </p>

      <p>
        Moreover, the results generated through the website are downloadable and
        can be printed anytime, anywhere. The possibility of unauthorized
        downloading and printing is therefore inevitable. In this connection,
        Chong Hua Hospital shall not be liable for unauthorized access of your
        personal and sensitive personal information due to circumstances beyond
        our control.
      </p>

      <p>
        Please be informed also that we collect information that your browser
        sends whenever you visit our site. This log data may include information
        such as your computer&apos;s Internet Protocol (IP) address, browser
        type, browser version, the pages of our site that you visit, the time
        and date of your visit, time spent on those pages, and other statistics.
      </p>

      <p>
        We keep personal data for a period required by law and only for the
        fulfilment of the declared, specified, and legitimate purposes;
      </p>

      <p>
        After which, personal data shall be disposed or discarded in a secure
        manner that would prevent further processing, unauthorized access, or
        disclosure to any other party or the public, or prejudice the interests
        of the data subjects.
      </p>

      <p>
        If you have any questions about our data privacy notice and your
        personal information, please contact us by mail, registered mail,
        private courier, facsimile, or email below:
      </p>

      <div className="flex flex-col">
        <p>ATTY. GERALDINE A. CAJILIG</p>
        <p>Data Protection Officer</p>
        <p>Tel #: (032) 255-8000 local 75111</p>
        <p>Email address:</p>
        <p>dataprotection@chonghua.com.ph</p>
      </div>
    </div>
  </div>
)

export default DoctorPrivacyNotice
