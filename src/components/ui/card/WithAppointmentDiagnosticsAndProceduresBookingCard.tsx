/*
 * Created Date: May 8th 2025, 1:29:53 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 28th 2025, 11:57:55 pm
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
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  APPOINTMENT_STATUS,
  DATETIME_FORMAT,
  MODE_OF_PAYMENT,
} from '@/utils/fixtures'
import { sortListByKey } from '@/utils/listHelper'
import { capitalize } from '@/utils/stringHelper'

const WithAppointmentDiagnosticsAndProceduresBookingCard: React.FC<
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

  const [isModalDelete, setIsModalDelete] = useState<boolean>(false)
  const [getProductCode, setGetProductCode] = useState<string>('')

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
        ? sortListByKey(
            value.map(item => ({
              description: item.description,
              productCode: item.productCode,
              isAppointment: item.isAppointment,
              appointmentDate: item.appointmentDate,
              appointmentTimeSlot: item.appointmentTimeSlot,
            })),
            'description',
          )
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
    setIsModalDelete(true)
    setGetProductCode(productCode)
  }

  const handleDeleteProcedure = async () => {
    setIsModalDelete(false)
    try {
      await deleteApprovedDxProceduresBooking(referenceId, getProductCode).then(
        () => {
          setIsModalDelete(false)
          router.reload()
        },
      )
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
          <div className="flex flex-col gap-2">
            <div className="flex flex-row justify-between items-center">
              <p className="body-bold">{`List of ${mode} Diagnostics and Procedures Booking`}</p>
              <InfoButton
                className="min-w-3 min-h-3"
                onClick={() => setIsPreProcedureModalOpen(true)}
              />
            </div>

            {procedureList.length > 0 && (
              <div className="flex flex-col w-full">
                {procedures.map((procedure: ProcedureInfoType) => (
                  <div
                    key={procedure.department}
                    className="flex flex-col gap-3 w-full py-2">
                    <div>
                      <p className="caption-regular text-gray-500">
                        Department
                      </p>
                      <p className="bodysub-regular text-wrap break-all w-1/4">
                        {procedure.department}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex flex-row w-full h-fit">
                        <p className="caption-regular text-gray-500 w-1/2">
                          Type of Service
                        </p>
                        <p className="caption-regular text-gray-500 w-1/2">
                          Schedule
                        </p>
                      </div>
                      {procedure.serviceList.map((item: ServiceInfoType) => (
                        <div
                          key={item.productCode}
                          className="flex flex-row justify-between bodysub-regular w-full h-fit flex-wrap">
                          <p className="w-1/2 h-fit">
                            {capitalize(item.description.toLocaleLowerCase())}
                          </p>
                          <div className="flex justify-between items-center w-1/2">
                            {item.appointmentDate &&
                              item.appointmentTimeSlot?.startTime &&
                              item.appointmentTimeSlot?.endTime && (
                                <p className="text-textTertiary">
                                  {`${formatDateTime(
                                    new Date(item.appointmentDate),
                                    DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
                                  )} (${convertMilitaryTimeString(item.appointmentTimeSlot.startTime)}-${convertMilitaryTimeString(item.appointmentTimeSlot.endTime)})`}
                                </p>
                              )}
                            {/* Trash Icon */}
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
        confirmMessage="Are you sure you want to cancel this booking?"
        className="gap-5"
        classNameConfirmText="text-left !pt-0 mt-5"
        open={isCancelOrderModalOpen}
        onOpenChange={setIsCancelOrderModalOpen}
        onYes={handleConfirmCancelOrder}
        onNo={() => setIsCancelOrderModalOpen(false)}
        width={600}
        showCloseButton
      />

      <ConfirmationModal
        confirmMessage="Are you sure you want to delete this procedure?"
        open={isModalDelete}
        onOpenChange={setIsModalDelete}
        onYes={() => {
          handleDeleteProcedure()
        }}
        onNo={() => setIsModalDelete(false)}
        width={600}
        showCloseButton
      />
    </>
  )
}

export default WithAppointmentDiagnosticsAndProceduresBookingCard
