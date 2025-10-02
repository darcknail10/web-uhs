/*
 * Created Date: June 25th 2025, 5:36:56 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 2:40:15 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { DOCTOR_STATUS_CODE } from '@/fixtures/doki'
import { transferToCover } from '@/services/inpatientService'
import useAuthStore from '@/state/useAuthStore'
import { GENERIC_ERROR_MESSAGE, YES } from '@/utils/fixtures'

import { Button } from '../button'
import ConfirmationModal from '../modal/ConfirmationModal'

interface IPatientDoctorsListCardProps {
  admission_no?: string
  doctorList: DoctorListItemType[]
  onTransferSuccess?: () => void
}

const PatientDoctorsListCard: React.FC<IPatientDoctorsListCardProps> = ({
  admission_no,
  doctorList,
  onTransferSuccess,
}): ReactNode => {
  const currentDoctor = useAuthStore(state => state.user)
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false)
  const [toCoverDoctorDetails, setToCoverDoctorDetails] =
    useState<ToCoverInpatientDoctorDetailsType>()
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const handleTransferApproval = (dr_fullName: string, dr_code: string) => {
    setToCoverDoctorDetails({
      dr_fullName,
      dr_code,
    })
    setIsConfirmModalOpen(true)
  }

  const handleConfirmedTransfer = async () => {
    setIsLoading(true)
    setIsConfirmModalOpen(false)

    if (admission_no) {
      try {
        const { is_success, data } = await transferToCover(
          admission_no,
          toCoverDoctorDetails?.dr_code ?? '',
          YES,
        )
        if (is_success) {
          toast.dismiss()
          toast.success(data, {
            duration: 1500,
            position: 'bottom-left',
          })

          onTransferSuccess?.()
        } else {
          toast.dismiss()
          toast.error(`${GENERIC_ERROR_MESSAGE} while transferring to cover`, {
            duration: 1500,
            position: 'bottom-left',
          })
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        console.error(
          'Error transfer approval: ',
          error?.message ?? GENERIC_ERROR_MESSAGE,
        )
      } finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <>
      <Card className="p-4">
        <CardHeader className="card-header">Doctors</CardHeader>
        <CardContent className="flex flex-col gap-6 p-0 pt-2">
          {doctorList.map(
            ({
              first_name,
              last_name,
              dr_code,
              status,
              status_code,
              is_transferred,
            }: DoctorListItemType) => (
              <div key={dr_code} className="flex flex-col gap-1">
                <p className="body-regular">{`Dr. ${first_name} ${last_name}`}</p>
                <Badge className="bg-gray-300 text-white text-[10px] w-fit">
                  {status}
                </Badge>
                {is_transferred === null &&
                  status_code === DOCTOR_STATUS_CODE.TO_COVER &&
                  dr_code !== currentDoctor?.doctorCode && (
                    <Button
                      variant="default"
                      size="sm"
                      className="!w-fit !h-fit capitalize text-[10px] text-black rounded-full !px-2.5 !py-1 bg-rescheduleYellow hover:bg-rescheduleYellow/80"
                      disabled={isLoading}
                      onClick={() =>
                        handleTransferApproval(
                          `Dr. ${first_name} ${last_name}`,
                          dr_code,
                        )
                      }>
                      Transfer Approval{' '}
                      {isLoading && <Loader2 className="animate-spin" />}
                    </Button>
                  )}
                {is_transferred === YES &&
                  status_code === DOCTOR_STATUS_CODE.TO_COVER &&
                  dr_code !== currentDoctor?.doctorCode && (
                    <Badge className="bg-rescheduleYellow text-black text-[10px] w-fit hover:bg-rescheduleYellow/80">
                      Approval Transferred
                    </Badge>
                  )}
              </div>
            ),
          )}
        </CardContent>
      </Card>
      <ConfirmationModal
        confirmMessage={`Are you sure you want to transfer approval to ${toCoverDoctorDetails?.dr_fullName}?`}
        open={isConfirmModalOpen}
        onOpenChange={setIsConfirmModalOpen}
        onYes={handleConfirmedTransfer}
        onNo={() => setIsConfirmModalOpen(false)}
      />
    </>
  )
}

export default PatientDoctorsListCard
