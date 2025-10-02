/*
 * Created Date: December 11th 2024, 12:54:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface IBookAppointmentButtonProps {
  variant?: 'outline'
  onClick?: VoidFunctionType
}

const BookAppointmentButton: React.FC<IBookAppointmentButtonProps> = ({
  variant,
  onClick,
}: IBookAppointmentButtonProps): ReactNode => (
  <Button variant={variant} className="w-[219px]" onClick={onClick}>
    Book an Appointment
  </Button>
)

export default BookAppointmentButton
