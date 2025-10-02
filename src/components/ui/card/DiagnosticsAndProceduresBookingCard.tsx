/*
 * Created Date: March 11th 2025, 1:39:52 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 11:57:32 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import CancelOrderButton from '@/components/ui/button/CancelOrderButton'
import InfoButton from '@/components/ui/button/InfoButton'
import { Card, CardContent } from '@/components/ui/card'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import PreProcedureModal from '@/components/ui/modal/PreProcedureModal'
import TrashIcon from '@/public/icons/trash.svg'
import {
  cancelDiagnosticsOrder,
  deleteApprovedDxProceduresBooking,
} from '@/services/diagnosticService'
import { APPOINTMENT_STATUS, MODE_OF_PAYMENT } from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

const DiagnosticsAndProceduresBookingCard: React.FC<
  IDiagnosticsAndProceduresBookingCardProps
> = ({
  mode,
  procedureList,
  status,
  paymentMethod,
  referenceId,
  requestNumber = '',
}: IDiagnosticsAndProceduresBookingCardProps): ReactNode => {
  const router: NextRouter = useRouter()
  const [isPreProcedureModalOpen, setIsPreProcedureModalOpen] =
    useState<boolean>(false)
  const [isCancelOrderModalOpen, setIsCancelOrderModalOpen] =
    useState<boolean>(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false)
  const [deleteProductCode, setDeleteProductCode] = useState<string>('')

  const preparationList: PreparationListItemType[] = procedureList.map(
    (item: RequestedDiagnosticsType) => ({
      typeOfService: item.description,
      preparation: item.preparation ?? '-',
    }),
  )

  // group data according to department
  const groupedProcedureList = Object.groupBy(
    procedureList,
    ({ departmentSite }: RequestedDiagnosticsType) => departmentSite.department,
  )
  const procedures: ProcedureInfoType[] = []
  for (const [key, value] of Object.entries(groupedProcedureList)) {
    procedures.push({
      department: key,
      serviceList: value
        ? value.map(item => ({
            description: item.description,
            productCode: item.productCode,
          }))
        : [],
    })
  }

  const handleConfirmCancelOrder = async () => {
    setIsCancelOrderModalOpen(false)

    try {
      await cancelDiagnosticsOrder(requestNumber)
      router.reload()
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Cancel Diagnostics Order error:', error.message)
      } else {
        console.error(
          'Cancel Diagnostics Order error:',
          'An unknown error occurred',
        )
      }
    }
  }

  const handleDeleteButton = (productCode: string) => {
    setIsDeleteModalOpen(true)
    setDeleteProductCode(productCode)
  }

  const handleDeleteProcedure = async () => {
    setIsDeleteModalOpen(false)
    try {
      await deleteApprovedDxProceduresBooking(
        referenceId,
        deleteProductCode,
      ).then(() => {
        setIsDeleteModalOpen(false)
        router.reload()
      })
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Delete Diagnostics and Procedure error:', error.message)
      } else {
        console.error(
          'Delete Diagnostics and Procedure error:',
          'An unknown error occurred',
        )
      }
    }
  }

  return (
    <>
      <Card className="no-hover-card">
        <CardContent className="card-content">
          <div className="flex flex-col gap-4">
            <div className="flex flex-row justify-between items-center">
              <p className="body-bold">{`List of ${mode} Diagnostics and Procedures Booking`}</p>
              <InfoButton
                className="min-w-3 min-h-3"
                onClick={() => setIsPreProcedureModalOpen(true)}
              />
            </div>

            {procedureList.length > 0 && (
              <div className="flex flex-col w-full">
                <div className="flex flex-row">
                  <p className="caption-regular text-gray-500 w-1/4">
                    Department
                  </p>
                  <p className="caption-regular text-gray-500 w-3/4">
                    Type of Service
                  </p>
                </div>
                {procedures.map((procedure: ProcedureInfoType) => (
                  <div
                    key={procedure.department}
                    className="flex flex-row w-full py-2">
                    <p className="bodysub-regular text-wrap break-all w-1/4">
                      {procedure.department}
                    </p>
                    <div className="flex flex-col gap-1 w-3/4">
                      {procedure.serviceList.map((item: ServiceInfoType) => (
                        <div
                          key={item.productCode}
                          className="flex flex-row justify-between w-full h-fit">
                          <p className="bodysub-regular h-fit">
                            {capitalize(item.description.toLocaleLowerCase())}
                          </p>
                          {status ===
                            APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT &&
                            [MODE_OF_PAYMENT.ONLINE, ''].includes(
                              paymentMethod || '',
                            ) &&
                            procedure.serviceList.length > 1 && (
                              <div
                                className="cursor-pointer"
                                onClick={() =>
                                  handleDeleteButton(item.productCode)
                                }>
                                <Image
                                  src={TrashIcon}
                                  alt=""
                                  width={16}
                                  height={16}
                                />
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {status === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT && (
              <div className="px-6">
                <CancelOrderButton
                  label="Booking"
                  onClick={() => setIsCancelOrderModalOpen(true)}
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <PreProcedureModal
        preparationList={preparationList}
        isOpen={isPreProcedureModalOpen}
        onClose={() => setIsPreProcedureModalOpen(false)}
      />

      <ConfirmationModal
        title="Cancel Diagnostics Booking"
        confirmMessage="Are you sure you want to cancel this booking?"
        open={isCancelOrderModalOpen}
        onOpenChange={setIsCancelOrderModalOpen}
        onYes={handleConfirmCancelOrder}
        onNo={() => setIsCancelOrderModalOpen(false)}
        className="w-[617px] gap-5"
        width={617}
        classNameConfirmText="text-left !pt-0"
      />

      <ConfirmationModal
        title="Delete Diagnostics Procedure"
        confirmMessage="Are you sure you want to delete this procedure?"
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onYes={() => {
          handleDeleteProcedure()
        }}
        onNo={() => setIsDeleteModalOpen(false)}
        width={600}
      />
    </>
  )
}

export default DiagnosticsAndProceduresBookingCard
