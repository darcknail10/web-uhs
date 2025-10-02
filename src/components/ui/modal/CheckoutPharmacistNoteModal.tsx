/*
 * Created Date: February 5th 2025, 2:10:24 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DialogProps } from '@radix-ui/react-dialog'

import { Button } from '../button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../dialog'
import FormTextArea from '../input/FormTextArea'
import { Label } from '../label'

type CheckoutPharmacistNoteModalProps = DialogProps &
  DialogContentAddtlProps & {
    note: string
    setNote: (_note: string) => void
  }

type PharmacistNoteForm = {
  pharmacistNote: string
}

const CheckoutPharmacistNoteModal: FC<CheckoutPharmacistNoteModalProps> = ({
  open,
  onOpenChange,
  defaultOpen,
  modal,
  setNote,
}) => {
  const defaultValues = useMemo(
    () => ({
      pharmacistNote: '',
    }),
    [],
  )
  const { control, handleSubmit } = useForm<PharmacistNoteForm>({
    defaultValues,
  })

  const handleSaveNote = (form: PharmacistNoteForm) => {
    setNote(form.pharmacistNote)
    onOpenChange?.(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      defaultOpen={defaultOpen}
      modal={modal}>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton
        className="flex flex-col max-w-[617px] gap-3">
        <DialogHeader>
          <DialogTitle>Add a note for your pharmacist</DialogTitle>

          <div className="flex flex-col gap-6">
            <div>
              <Label className="body-bold !text-xs whitespace-nowrap text-textPrimary mb-1 required">
                Instructions
              </Label>
              <Controller
                control={control}
                name="pharmacistNote"
                render={({ field: { onChange, value } }) => (
                  <FormTextArea
                    id="pharmacistNote"
                    placeholder="Type instructions here"
                    value={value}
                    onChange={onChange}
                    isFloatingLabel={false}
                    rows={6}
                    className="resize-none"
                    showCounter={true}
                    maxLength={450}
                  />
                )}
              />
            </div>
            <Button
              type="button"
              size="full"
              className="h6-bold normal-case rounded-xl"
              onClick={handleSubmit(handleSaveNote)}>
              Save instructions
            </Button>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default CheckoutPharmacistNoteModal
