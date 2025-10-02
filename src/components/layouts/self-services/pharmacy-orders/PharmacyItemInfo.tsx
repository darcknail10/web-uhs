/*
 * Created Date: February 4th 2025, 4:45:22 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useState } from 'react'
import Image from 'next/image'
import SubmitButton from '@/components/ui/button/SubmitButton'
import QuantityStepper from '@/components/ui/input/QuantityStepper'
import SkeletonImage from '@/components/ui/loader/SkeletonImage'
import PlaceholderImage from '@/public/images/placeholder.svg'
import { formatAmount } from '@/utils/stringHelper'

interface IPharmacyItemInfoProps {
  product: ProductDetailType
  loading: boolean
  addToCart: (itemCode: string, quantity: number) => void
}

const PharmacyItemInfo = ({
  product,
  addToCart,
  loading = false,
}: IPharmacyItemInfoProps) => {
  const [quantity, setQuantity] = useState(1)
  return (
    <div className="flex flex-1 flex-col">
      {loading ? (
        <SkeletonImage className="!h-[293px] !w-[528px]" />
      ) : (
        <Image
          src={product.imageUrl || PlaceholderImage}
          width={528}
          height={293}
          alt="placholder"
          className="mb-2 w-full object-cover object-center"
        />
      )}
      <p className="h2 text-textPrimary font-bold">
        {formatAmount(product?.price ?? 0)}
      </p>
      <h5 className="pharmacy-card-title">{product?.brandName}</h5>
      <p className="body-regular text-gray-500 !text-xs">
        {product?.unitOfMeasure}
      </p>
      <p className="body-regular text-secondary !text-sm mt-2">
        {product?.productGroup}
      </p>

      <div className="flex justify-between gap-4 mt-10">
        <QuantityStepper
          value={quantity}
          onChange={setQuantity}
          step={1}
          incrementButtonVariant="ghost"
          minValue={1}
          loading={loading}
        />
        <SubmitButton
          variant="default"
          className="flex-1 normal-case h6-bold"
          disabled={quantity === 0 || loading}
          loading={loading}
          onClick={() => addToCart(product?.productCode, quantity)}>
          Add to bag
        </SubmitButton>
      </div>
    </div>
  )
}

export default PharmacyItemInfo
