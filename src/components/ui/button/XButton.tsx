/*
 * Created Date: January 2nd 2025, 1:11:54 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { X } from 'lucide-react'

interface IXButtonProps {
  onClose: VoidFunctionType
}

const XButton: React.FC<IXButtonProps> = ({
  onClose,
}: IXButtonProps): ReactNode => (
  <button className=" text-gray-500 hover:text-gray-700 p-0" onClick={onClose}>
    <X size={24} />
  </button>
)

export default XButton
