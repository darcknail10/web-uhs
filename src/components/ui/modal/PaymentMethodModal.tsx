import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import PaymentCardIcon from '@/public/images/payment-card-icon.svg'
import { DxPaymentMethod } from '@/utils/fixtures'
import { DialogProps } from '@radix-ui/react-dialog'

type PaymentMethodModalProps = DialogProps & {
  onSelectPaymentMethod: (_value: string) => void
}

const CustomRadioButton: React.FC<ICustomRadioButtonProps> = ({
  isSelected,
}: ICustomRadioButtonProps): ReactNode => (
  <div className="relative w-5 h-5 flex items-center justify-center">
    <div
      className={clsx(
        'w-full h-full rounded-full flex items-center justify-center transition-all duration-200',
        isSelected ? 'border-[5px] border-primary' : 'border-2 border-gray-400',
      )}>
      {isSelected && <div className="h-1 bg-white rounded-full"></div>}
    </div>
  </div>
)

const PaymentMethodModal = ({
  open,
  onOpenChange,
  modal,
  onSelectPaymentMethod,
}: PaymentMethodModalProps) => {
  const [selectedPayment, setSelectedPayment] = useState<string | undefined>()

  const paymentOptions: PaymentOptionsType[] = [
    // {
    // TODO: restore later when these payment methods can be used
    //   title: 'Over the Counter',
    //   description: 'Pay in Cash',
    //   icon: OTCCardIcon,
    //   value: DxPaymentMethod.OTC,
    // },
    // {
    //   title: 'Letter of Authorization',
    //   description: '',
    //   icon: LetterOfAuthorizationIcon,
    //   value: DxPaymentMethod.LOA,
    // },
    {
      title: 'Debit/Credit Card/GCash',
      description: 'Digital payment options available',
      icon: PaymentCardIcon,
      value: DxPaymentMethod.OTA,
    },
  ]

  useEffect(() => {
    if (selectedPayment) {
      onSelectPaymentMethod(selectedPayment)
    }
  }, [selectedPayment, onSelectPaymentMethod])

  const handleRadioButtonClick = () => {
    if (onOpenChange) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
      <DialogContent showCloseButton>
        <DialogTitle>Payment Method</DialogTitle>
        <RadioGroup
          value={selectedPayment}
          onValueChange={setSelectedPayment}
          className="space-y-2">
          {paymentOptions.map(item => {
            const isSelected: boolean =
              selectedPayment === item.value.toString()

            return (
              <Label
                key={item.title}
                className={`flex items-center justify-between rounded-lg border p-5 gap-4 cursor-pointer transition ${
                  isSelected
                    ? `border-primary bg-greenHighlight`
                    : 'border-gray-300'
                }`}>
                <div className="flex items-center gap-4">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={35}
                    height={35}
                  />
                  <div className="flex flex-col">
                    <p className="font-bold">{item.title}</p>
                    {item.description?.trim() && (
                      <p className="text-sm text-gray-400">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Custom Radio Button */}
                <RadioGroupItem
                  value={item.value.toString()}
                  id={item.value.toString()}
                  className="peer hidden"
                  onClick={handleRadioButtonClick}
                />
                <CustomRadioButton isSelected={isSelected} />
              </Label>
            )
          })}
        </RadioGroup>
      </DialogContent>
    </Dialog>
  )
}

export default PaymentMethodModal
