/*
 * Created Date: February 5th 2025, 1:55:44 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CheckoutPharmacistNoteModal from '@/components/ui/modal/CheckoutPharmacistNoteModal'

import ContentContainer from '../ContentContainer'
interface ICheckoutPharmacistNoteProps {
  onNoteChange: (note: string) => void
}

const CheckoutPharmacistNote: FC<ICheckoutPharmacistNoteProps> = ({
  onNoteChange,
}) => {
  const [isNoteModalOpen, setIsNoteModalOpen] = useState<boolean>(false)
  const [note, setNote] = useState<string>('')

  useEffect(() => {
    onNoteChange(note)
  }, [note])

  return (
    <>
      <ContentContainer
        title=""
        className="max-w-[560px]"
        hasTitleButton={false}
        hasSubtitle={false}
        isBackHidden={true}
        contentClassName="px-6 pt-4 pb-9">
        <div className="flex flex-col gap-4">
          <p className="h6-bold">Add a note for your pharmacist</p>
          {note ? (
            <div className="flex flex-row items-center p-3 border border-stroke rounded-lg">
              <div className="flex-1 flex-col">
                <p className="body-regular text-textPrimary">{note}</p>
                <Button
                  variant="link"
                  size="sm"
                  className="body-bold text-primary normal-case p-0"
                  onClick={() => setIsNoteModalOpen(true)}>
                  Edit note
                </Button>
              </div>
              <ChevronRight size={24} strokeWidth={2.8} />
            </div>
          ) : (
            <Button
              variant="default"
              size="full"
              className="body-bold bg-secondary text-primary hover:bg-secondary"
              onClick={() => setIsNoteModalOpen(true)}>
              <div className="flex flex-1 justify-between normal-case">
                Add a note
                <ChevronRight size={24} strokeWidth={2.8} />
              </div>
            </Button>
          )}
        </div>
      </ContentContainer>
      <CheckoutPharmacistNoteModal
        open={isNoteModalOpen}
        onOpenChange={setIsNoteModalOpen}
        note={note}
        setNote={setNote}
      />
    </>
  )
}

export default CheckoutPharmacistNote
