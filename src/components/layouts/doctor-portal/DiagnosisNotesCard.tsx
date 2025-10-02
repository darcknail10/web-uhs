/*
 * Created Date: July 10th 2025, 3:24:38 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 12th 2025, 3:55:41 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'

interface IDiagnosisNotesCardProps {
  diagnosis: string
  revision_note: string
}

const DiagnosisNotesCard: React.FC<IDiagnosisNotesCardProps> = ({
  diagnosis,
  revision_note,
}): ReactNode => {
  const formattedDiagnosis: string = diagnosis
    .replace(/(\d+\.\))/g, '\n$1')
    .trim()
  const diagnosisMultiLine: string[] = formattedDiagnosis.split('\n')
  return (
    <div className="flex flex-col pt-2 min-h-full">
      <div className="revision-dx-section-bordered">
        <p className="revision-dx-label-tertiary">Final Diagnosis</p>
        {diagnosisMultiLine.map((line, index) => (
          <p key={index} className="revision-dx-body-subtle-tertiary">
            {line.trim()}
          </p>
        ))}
      </div>
      <div className="revision-dx-section-bordered">
        <p className="revision-dx-label-tertiary">Revision Note</p>
        <p className="max-w-[350px] revision-dx-body-subtle-tertiary">
          {revision_note || '—'}
        </p>
      </div>
    </div>
  )
}

export default DiagnosisNotesCard
