/*
 * Created Date: February 3rd 2025, 5:03:19 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, ReactNode, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { Card } from '@/components/ui/card'
import PlaceholderImage from '@/public/images/placeholder.svg'
import { PAGE_URL } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

import QuantityStepper from '../input/QuantityStepper'
import SkeletonImage from '../loader/SkeletonImage'

const PharmacyListCard: FC<IPharmacyOrderListCardProps> = ({
  itemCode,
  genericName,
  brandName,
  imageUrl,
  description,
  amount,
  loading,
  onChange,
}): ReactNode => {
  const router = useRouter()
  const [quantity, setQuantity] = useState(0)

  const handleChangeQuantity = async (itemCode: string, quantity: number) => {
    setQuantity(quantity)
    onChange(itemCode, quantity)
  }

  return (
    <Card
      className="flex flex-col justify-center !items-stretch p-3 w-[290px] min-h-full"
      onClick={() => router.push(`${PAGE_URL.PHARMACY_ORDERS}/${itemCode}`)}>
      <div className="flex flex-1 flex-col">
        {loading ? (
          <SkeletonImage className="!h-[145px] mb-2" />
        ) : (
          <Image
            src={imageUrl || PlaceholderImage}
            alt="placholder"
            className="mb-2 w-[258px] h-[145px] object-cover object-center"
            width={258}
            height={145}
          />
        )}
        <h5 className="pharmacy-card-title break-all">{genericName}</h5>
        <h5 className="pharmacy-card-title break-all">{brandName}</h5>
        <p className="body-regular text-gray-500 !text-xs">{description}</p>

        <div className="flex justify-between items-end mt-auto">
          <p className="body-bold text-textPrimary">{formatAmount(amount)}</p>

          <QuantityStepper
            value={quantity}
            onChange={value => handleChangeQuantity(itemCode, value)}
            step={1}
            collapsable
          />
        </div>
      </div>
    </Card>
  )
}

export default PharmacyListCard
