/*
 * Created Date: June 16th 2025, 1:56:50 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 8th 2025, 2:00:56 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import clsx from 'clsx'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { getRoleOptions } from '@/services/userRoleService'
import { DialogProps } from '@radix-ui/react-dialog'

type SelectRoleModalProps = DialogProps & {
  onSelectRole: (_value: string) => void
  onButtonClick: () => void
}

const CustomRadioButton: React.FC<ICustomRadioButtonProps> = ({
  isSelected,
}: ICustomRadioButtonProps): ReactNode => (
  <div className="relative w-5 h-5 flex items-center justify-center">
    <div
      className={clsx(
        'w-full h-full rounded-full flex items-center justify-center transition-all duration-200 border',
        isSelected ? 'border-primary' : 'border-stroke',
      )}>
      {isSelected && <div className="h-2 w-2 bg-primary rounded-full"></div>}
    </div>
  </div>
)

const SelectRoleModal: React.FC<SelectRoleModalProps> = ({
  open,
  modal,
  onOpenChange,
  onSelectRole,
  onButtonClick,
}: SelectRoleModalProps): ReactNode => {
  const [selectedRole, setSelectedRole] = useState<string | undefined>()
  const [isOkButtonEnabled, setIsOkButtonEnabled] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [roleOptionValue, setRoleOptionValue] = useState<Option[]>([])

  useEffect(() => {
    const fetchRoleOptions = async () => {
      setIsLoading(true)
      try {
        const { data } = await getRoleOptions()
        setRoleOptionValue(data)
      } catch (error: unknown) {
        console.error('Error fetching role options: ', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRoleOptions()
  }, [])

  useEffect(() => {
    if (selectedRole) {
      onSelectRole(selectedRole)
      setIsOkButtonEnabled(true)
    }
  }, [selectedRole, onSelectRole])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
      <DialogContent showCloseButton>
        <DialogTitle>Role</DialogTitle>
        <div className="flex flex-col gap-8">
          <RadioGroup
            value={selectedRole}
            onValueChange={setSelectedRole}
            className="space-y-2">
            {isLoading ? (
              <div className="self-center mt-4 w-full h-full flex justify-center items-center">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              roleOptionValue
                .slice()
                .sort((s1, s2) => s1.label.localeCompare(s2.label))
                .map((item: Option) => {
                  const isSelected: boolean =
                    selectedRole === item.value.toString()

                  return (
                    <div
                      key={item.label}
                      className={clsx('rounded-lg', {
                        'bg-secondary p-1': isSelected,
                      })}>
                      <Label
                        className={clsx(
                          'flex flex-row justify-between w-full rounded-lg px-4 py-3 border',
                          {
                            'border-stroke': !isSelected,
                            'border-primary': isSelected,
                          },
                        )}>
                        <p className="font-semibold">{item.label}</p>
                        <RadioGroupItem
                          value={item.value}
                          id={item.value}
                          className="peer hidden"
                        />
                        <CustomRadioButton isSelected={isSelected} />
                      </Label>
                    </div>
                  )
                })
            )}
          </RadioGroup>
          <Button
            className="h6-bold capitalize w-full"
            disabled={!isOkButtonEnabled}
            onClick={onButtonClick}>
            Okay
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SelectRoleModal
