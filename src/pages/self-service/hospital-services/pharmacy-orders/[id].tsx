/*
 * Created Date: February 4th 2025, 3:12:54 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React, { ReactNode, useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import PharmacyItemInfo from '@/components/layouts/self-services/pharmacy-orders/PharmacyItemInfo'
import { Button } from '@/components/ui/button'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import GenericModal from '@/components/ui/modal/GenericModal'
import SelectLocationModal from '@/components/ui/modal/SelectLocationModal'
import { addProductToBag, getProductDetails } from '@/services/pharmacyService'
import { useBagStore } from '@/state/useBagStore'
import { useLocationStore } from '@/state/useLocationStore'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const PharmacyItemInfoPage = () => {
  const router = useRouter()
  const { setLocation, getLocationDetails, location } = useLocationStore()
  const id: string = router.query.id as string

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isAddLoading, setIsAddLoading] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [isForceSiteModal, setIsForceSiteModal] = useState<boolean>(false)
  const [selectedSite, setSelectedSite] = useState<PickupLocationType>({
    name: getLocationDetails(location)?.name ?? '',
    value: location ?? '',
  })

  const { setBagItems } = useBagStore()
  const [productDetail, setProductDetail] = useState<ProductDetailType>(
    {} as ProductDetailType,
  )

  useEffect(() => {
    if (id) {
      loadProductDetail()
    }
  }, [selectedSite, id])

  const locationSelect = (): ReactNode => {
    return (
      <div className="flex flex-col gap-y-0">
        <div className="flex flex-row items-center">
          <Button
            variant="link"
            size="sm"
            asChild
            className="rounded-full max-w-fit px-0 hover:bg-transparent hover:no-underline"
            onClick={() => setIsModalOpen(true)}>
            <div className="flex items-center">
              <span className="h5-bold capitalize text-textPrimary">
                Pick-Up Location
              </span>
            </div>
          </Button>
          <ChevronDown size={24} />
        </div>
        <h5 className="h5-regular text-gray-500">{selectedSite.name || '-'}</h5>
      </div>
    )
  }

  const handleAddtoCart = (productCode: string, qty: number) => {
    if (!selectedSite || !selectedSite.name || selectedSite.value === '-') {
      setIsForceSiteModal(true)
      return
    }

    addToBag(productCode, qty)
  }

  const loadProductDetail = async () => {
    setIsLoading(true)

    try {
      const { data } = await getProductDetails(
        id,
        location === '-' ? 'Cebu' : location,
      )
      setProductDetail(data)
    } catch (error) {
      console.error('loadProductDetail error: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
    } finally {
      setIsLoading(false)
    }
  }

  const addToBag = useCallback(
    async (productCode: string, qty: number) => {
      setIsAddLoading(true)

      const payload = {
        location: location === '-' ? selectedSite.value : location,
        productCode,
        qty,
      }

      try {
        const { success, message, data } = await addProductToBag({ ...payload })

        if (success) {
          toast.success(message)
          setBagItems([...data])
        } else {
          toast.error(message)
        }
      } catch (error) {
        console.error('addToBag error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      } finally {
        setIsAddLoading(false)
      }
    },
    [selectedSite.value],
  )

  return (
    <>
      <ContentContainer
        title=""
        className="max-w-[560px]"
        hasTitleButton={false}
        hasSubtitle={true}
        subtitleContent={locationSelect()}
        contentClassName="px-6 pt-4 pb-9">
        {isLoading ? (
          <SkeletonCard />
        ) : (
          <PharmacyItemInfo
            product={productDetail}
            loading={isAddLoading}
            addToCart={handleAddtoCart}
          />
        )}
      </ContentContainer>

      <SelectLocationModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        site={selectedSite}
        setSite={site => {
          setLocation(site.value)
          setSelectedSite(site)
        }}
      />

      <GenericModal
        open={isForceSiteModal}
        onOpenChange={() => {
          setIsModalOpen(false)
        }}
        confirmText="Okay"
        content="Please select your preferred Pick-Up Location"
        confirm={() => {
          setIsForceSiteModal(false)
          setIsModalOpen(true)
        }}
      />
    </>
  )
}

export default PharmacyItemInfoPage
