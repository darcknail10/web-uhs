/*
 * Created Date: June 9th 2025, 6:41:01 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { ReactNode, useState } from 'react'
import { SquareArrowOutUpRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { getCxiDiagnosticChargeSlipImage } from '@/services/diagnosticService'
import {
  CHARGE_SLIP_CARD_LAYOUT,
  GENERIC_ERROR_MESSAGE,
} from '@/utils/fixtures'

import { Button } from '../button'
import { Card, CardContent } from '../card'
import DownloadModal from '../modal/DownloadModal'

interface IChargeSlipCardProps {
  requestId: number
  chargeSlips: ChargeSlipDataType[]
  layout?: ChargeSlipCardLayoutType
}

const modalDefaultValue: PreviewDataType = {
  title: '',
  imagePreview: '',
  modalTitle: '',
  type: '',
  isActive: false,
  data: {},
}

const ChargeSlipCard: React.FC<IChargeSlipCardProps> = ({
  requestId,
  chargeSlips,
  layout = CHARGE_SLIP_CARD_LAYOUT.CHI,
}: IChargeSlipCardProps): ReactNode => {
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] =
    useState<PreviewDataType>(modalDefaultValue)
  const [isFetching, setIsFetching] = useState<boolean>(false)

  const renderChargeSlipCxiLayout = (
    index: number,
    item: ChargeSlipDataType,
  ): ReactNode => {
    return (
      <CardContent
        key={index}
        className="px-0 pt-0 pb-3 last:pb-0 flex justify-between items-center w-full hover:text-black">
        <p className="text-sm">{item.departmentName}</p>
        <Button
          variant="secondary"
          size="lg"
          className="bg-grey-50 rounded-full body-bold text-textPrimary"
          disabled={isFetching}
          onClick={() => handleViewChargeSlip(item)}>
          <SquareArrowOutUpRight />
          View
        </Button>
      </CardContent>
    )
  }

  const renderChargeSlipChiLayout = (
    index: number,
    item: ChargeSlipDataType,
  ): ReactNode => {
    return (
      <CardContent
        key={index}
        className="px-0 py-0 flex justify-between items-center w-full hover:text-black">
        <p className="text-sm">{item.departmentName}</p>
        <Button
          variant="link"
          size="sm"
          className="body-bold text-textPrimary normal-case"
          disabled={isFetching}
          onClick={() => handleViewChargeSlip(item)}>
          View
        </Button>
      </CardContent>
    )
  }

  const renderNoChargeSlips = (): ReactNode => {
    return <p className="h5-regular text-textPrimary">No available file</p>
  }

  const handleViewChargeSlip = async (chargeSlipFile: ChargeSlipDataType) => {
    setIsFetching(true)
    try {
      const responseBlob: Blob | null = await getCxiDiagnosticChargeSlipImage(
        requestId,
        chargeSlipFile.departmentSiteId,
      )

      if (!responseBlob) {
        setIsOpenDownloadModal(false)
        toast.error('Charge slip image failed to load.')
        return
      }

      setModalDataView({
        ...modalDefaultValue,
        title: chargeSlipFile.departmentName,
        imagePreview: responseBlob,
        modalTitle: chargeSlipFile.departmentName,
        type: 'CHARGE_SLIP',
        isActive: true,
      })

      setIsOpenDownloadModal(true)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setIsOpenDownloadModal(false)
      console.error(
        'Error fetching charge slip image: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsFetching(false)
    }
  }

  return (
    <>
      <DownloadModal
        onOpenChange={() => {
          setModalDataView(modalDefaultValue)
          setIsOpenDownloadModal(false)
        }}
        title={modalDataView?.title}
        imagePreview={modalDataView?.imagePreview}
        imageHeight={550}
        imageWidth={870}
        open={isOpenDownloadModal}
      />

      <Card className="no-hover-card overflow-hidden h-min">
        <div className="flex flex-col gap-3 text-xs p-4">
          <p className="body-bold normal-case">Charge Slip</p>
          <div>
            {chargeSlips?.map((item, index) =>
              (() => {
                switch (layout) {
                  case CHARGE_SLIP_CARD_LAYOUT.CXI:
                    return renderChargeSlipCxiLayout(index, item)
                  case CHARGE_SLIP_CARD_LAYOUT.CHI:
                    return renderChargeSlipChiLayout(index, item)
                  default:
                    return renderNoChargeSlips()
                }
              })(),
            )}
          </div>
        </div>
      </Card>
    </>
  )
}

export default ChargeSlipCard
