import React from 'react'
import FormTextArea from '@/components/ui/input/FormTextArea'

interface DiagnosisNoteSectionProps {
  inputDiagnosisValue: string
  inputNoteValue?: string
  handleInputDiagnosis: (value: string) => void
  handleInputNote?: (value: string) => void
  showNote: boolean
}

const DiagnosisNoteSection: React.FC<DiagnosisNoteSectionProps> = ({
  inputDiagnosisValue,
  inputNoteValue,
  handleInputDiagnosis,
  handleInputNote,
  showNote,
}) => {
  return (
    <div className="flex-1 min-w-[40%] space-y-6">
      <div className="space-y-2">
        <h4 className="font-bold text-base">Impression/Diagnosis</h4>
        <FormTextArea
          placeholder="Impression/Diagnosis"
          value={inputDiagnosisValue}
          maxLength={450}
          onChange={handleInputDiagnosis}
          showCounter
          isFloatingLabel={false}
        />
      </div>
      {showNote && (
        <div className="space-y-2">
          <h4 className="font-bold text-base">Note</h4>
          <FormTextArea
            placeholder="Enter Note"
            value={inputNoteValue}
            maxLength={450}
            onChange={handleInputNote}
            showCounter
            isFloatingLabel={false}
          />
        </div>
      )}
    </div>
  )
}

export default DiagnosisNoteSection
