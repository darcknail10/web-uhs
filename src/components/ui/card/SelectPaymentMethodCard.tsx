/*
 * Created Date: March 21st 2025, 5:23:45 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 21st 2025, 6:19:20 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import LetterOfAuthorizationIcon from '@/public/images/letter-of-authorization-icon.svg'
import OTCCardIcon from '@/public/images/otc-cash.svg'
import PaymentCardIcon from '@/public/images/payment-card-icon.svg'
interface ISelectPaymentMethodCardProps {
  onSelectPaymentMethod: () => void
  onPayAndConfirm?: () => void
  selectedPaymentMethod: string | null
  variant?: 'Simple' | 'Full'
}

const SelectPaymentMethodCard = ({
  onSelectPaymentMethod,
  selectedPaymentMethod,
  onPayAndConfirm,
  variant = 'Full',
}: ISelectPaymentMethodCardProps) => {
  const paymentIcons: Record<string, StaticImport> = {
    '0': OTCCardIcon,
    '1': LetterOfAuthorizationIcon,
    '2': PaymentCardIcon,
  }
  const paymentMethodLabel: Record<string, string> = {
    '0': 'Over the Counter',
    '1': 'Letter of Authorization',
    '2': 'Debit/Credit Card/GCash',
  }
  const isDisabled: boolean = !selectedPaymentMethod

  const renderPaymentMethodIcon = (): ReactNode => {
    const iconSrc = selectedPaymentMethod
      ? paymentIcons[selectedPaymentMethod]
      : null

    return iconSrc ? (
      <Image src={iconSrc} alt="" width={35} height={35} />
    ) : null
  }

  return (
    <Card
      className={`no-hover-card ${variant === 'Simple' ? '!shadow-none !border-none !p-0' : ''}`}>
      <CardContent
        className={`card-content ${variant === 'Simple' ? '!p-0' : ''}`}>
        <div className="flex flex-col gap-4">
          <p className="body-bold">Payment Method</p>

          <div className="flex flex-col gap-2">
            <Button
              variant="plain"
              className="flex flex-row justify-between items-center w-full border border-stroke h-[55px]"
              onClick={onSelectPaymentMethod}>
              <div className="flex items-center gap-2">
                {renderPaymentMethodIcon()}
                <p className="bodysub-bold text-textPrimary">
                  {selectedPaymentMethod
                    ? paymentMethodLabel[selectedPaymentMethod]
                    : 'Select Payment'}
                </p>
              </div>
              <ChevronRight />
            </Button>
          </div>

          {variant === 'Full' && (
            <Button
              className="rounded-xl py-4 normal-case w-full"
              onClick={onPayAndConfirm}
              disabled={isDisabled}>
              <h6 className="h6-bold">Pay and Confirm</h6>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default SelectPaymentMethodCard
