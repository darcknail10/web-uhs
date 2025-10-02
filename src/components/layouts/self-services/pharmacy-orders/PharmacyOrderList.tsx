/*
 * Created Date: February 3rd 2025, 4:48:03 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, ReactNode } from 'react'
import PharmacyListCard from '@/components/ui/card/PharmacyListCard'

interface IPharmacyOrderListProps {
  medicines: IPharmacyOrderListCardProps[]
  loading: boolean
  onSelect: (_productCode: string, quantity: number) => void
}

const PharmacyOrderList: FC<IPharmacyOrderListProps> = ({
  medicines,
  loading,
  onSelect,
}): ReactNode => {
  const handleQuantityChange = (productCode: string, quantity: number) => {
    onSelect(productCode, quantity)
  }

  return (
    <div className="pharmacy-list-grid">
      {medicines.map((medicine: IPharmacyOrderListCardProps) => (
        <PharmacyListCard
          key={`medicine-list-${medicine.itemCode}-${medicine.brandName}`}
          {...medicine}
          loading={loading}
          onChange={handleQuantityChange}
        />
      ))}
    </div>
  )
}

export default PharmacyOrderList
