/*
 * Created Date: February 3rd 2025, 4:00:23 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: April 30th 2025, 10:47:15 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import React, { FC, ReactNode, useCallback, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { debounce } from 'lodash'
import { ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import PharmacyOrderList from '@/components/layouts/self-services/pharmacy-orders/PharmacyOrderList'
import { Button } from '@/components/ui/button'
import SearchBar from '@/components/ui/input/SearchBar'
import GenericModal from '@/components/ui/modal/GenericModal'
import ChangeLocationConfirmationModal from '@/components/ui/modal/LocationChangeConfirmationModal'
import SelectLocationModal from '@/components/ui/modal/SelectLocationModal'
import ListPagination from '@/components/ui/pagination/Pagination'
import NoSearchResults from '@/components/ui/placeholder/NoSearchResults'
import {
  addProductToBag,
  deleteProductsInBag,
  getPharmacyBag,
  getPharmacyList,
  updateProductInBag,
} from '@/services/pharmacyService'
import { useBagStore } from '@/state/useBagStore'
import { useLocationStore } from '@/state/useLocationStore'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const PharmacyOrderspage: FC = () => {
  const router: NextRouter = useRouter()
  const { setBagItems } = useBagStore()

  const {
    setLocation,
    getLocationDetails,
    location,
    hasHydrated,
    resetLocation,
  } = useLocationStore()
  const { bagItems, updateItemInBag, resetPharmacyBag, removeItemInBag } =
    useBagStore()
  const [isForceSiteModal, setIsForceSiteModal] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [medicineList, setMedicineList] = useState<
    IPharmacyOrderListCardProps[]
  >([])
  const [confirmLocationModalOpen, setConfirmLocationModalOpen] =
    useState<boolean>(false)

  const defaultPageSize: number = 9
  const defaultPaginationRequest: PaginationRequestType = {
    pageNumber: 1,
    pageSize: defaultPageSize,
  }
  const [selectedSite, setSelectedSite] = useState<PickupLocationType>({
    name: getLocationDetails(location)?.name ?? '',
    value: location,
  })
  const [confirmSelectedSite, setConfirmSelectedSite] =
    useState<PickupLocationType>({
      name: getLocationDetails(location)?.name ?? '',
      value: location,
    })

  const [pagination, setPagination] = useState<
    PaginationDetailsType | undefined
  >(undefined)
  const [paginationRequest, setPaginationRequest] =
    useState<PaginationRequestType>(defaultPaginationRequest)
  const [currentPage, setCurrentPage] = useState<number>(
    defaultPaginationRequest.pageNumber,
  )
  const [searchKey, setSearchKey] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    const loadPharmacyItems = async () => {
      try {
        setIsLoading(true)
        const {
          data,
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        } = await getPharmacyList(
          selectedSite.value,
          searchKey,
          paginationRequest.pageNumber,
          paginationRequest.pageSize,
        )

        const pharmacyList = data?.map(
          (item: BagItemType & ProductDetailType) => {
            return {
              itemCode: item.productCode,
              brandName: item.brandName,
              genericName: item.genericName,
              imageUrl: item.imageUrl,
              amount: item.price,
              description: item.unitOfMeasure,
            }
          },
        )

        if (!pharmacyList.length) {
          resetLocation()
        }
        setMedicineList(pharmacyList)
        setPagination({
          totalRecords,
          pageNumber,
          pageSize,
          totalPages,
          hasNextPage,
          hasPreviousPage,
        })
      } catch (error) {
        console.error('loadPharmacyItems error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      } finally {
        setIsLoading(false)
      }
    }

    if (location) {
      loadPharmacyItems()
    }
  }, [searchKey, paginationRequest.pageNumber, selectedSite, location])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: currentPage })
  }, [currentPage])

  useEffect(() => {
    setPaginationRequest({ ...paginationRequest, pageNumber: 1 })
  }, [searchKey])

  useEffect(() => {
    if (hasHydrated) {
      setSelectedSite({
        name: getLocationDetails(location)?.name ?? '',
        value: location,
      })
      if (location !== '-') {
        loadMyBag()
      } else {
        resetPharmacyBag()
      }
    }
  }, [location, hasHydrated])

  const handleSearch = (value: string) => {
    debouncedSearch(value)
  }

  const debouncedSearch = useCallback(
    debounce((text: string) => {
      if (text && text.length >= 3) setSearchKey(text)
      else if (text.length === 0) setSearchKey('')
    }, 250),
    [],
  )

  const debouncedAddBagItem = useCallback(
    debounce((productCode: string, quantity: number) => {
      addBagItem(productCode, quantity)
    }, 1000),
    [location],
  )

  const debouncedUpdateBagItem = useCallback(
    debounce((productCode: string, quantity: number) => {
      updateBagItem(productCode, quantity)
    }, 1000),
    [location],
  )

  const handleProductSelect = (productCode: string, quantity: number) => {
    if (selectedSite.value === '-') {
      setIsForceSiteModal(true)
      return
    }

    const existingProduct = bagItems.find(
      item => item.productCode === productCode,
    )

    if (quantity > 0) {
      if (!existingProduct) {
        debouncedAddBagItem(productCode, quantity)
      } else {
        debouncedUpdateBagItem(productCode, quantity)
      }
      return
    }

    if (existingProduct?.quantity === 1) {
      handleRemoveItemInBag([productCode])
    }
  }

  const handleRemoveItemInBag = async (productCode: string[]) => {
    if (productCode.length > 0) {
      try {
        const { success } = await deleteProductsInBag(
          location as PharmacySiteType,
          productCode,
        )
        if (success) {
          removeItemInBag(productCode)
        }
      } catch (error) {
        console.error('removeBagItem error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      }
    }
  }
  const addBagItem = async (productCode: string, qty: number) => {
    try {
      const payload = {
        location,
        productCode,
        qty,
      }

      const { success, message, data } = await addProductToBag({ ...payload })
      if (!success) {
        toast.error(message)
      } else {
        setBagItems([...data])
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const updateBagItem = async (productCode: string, quantity: number) => {
    try {
      const payload = {
        site: location as PharmacySiteType,
        productCode,
        qty: quantity,
      }

      const { success, message } = await updateProductInBag(payload)
      if (!success) {
        toast.error(message)
      } else {
        updateItemInBag(productCode, quantity)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleChangeLocation = (site: PickupLocationType) => {
    if (site.value !== location) {
      if (bagItems.length > 0) {
        setConfirmSelectedSite(site)
        setConfirmLocationModalOpen(true)
        return
      }
      setSelectedSite(site)
      setLocation(site.value)
    }
  }

  const handleConfirmLocationChange = () => {
    setSelectedSite(confirmSelectedSite)
    setLocation(confirmSelectedSite.value)
    setConfirmSelectedSite({ name: '', value: '' })
    setConfirmLocationModalOpen(false)
  }

  /* Only show modal if the bag is not empty */
  const handlePickupLocationClick = () => {
    setIsModalOpen(true)
  }

  const loadMyBag = async () => {
    try {
      const { location: bagLocation } = await getPharmacyBag(
        location as PharmacySiteType,
      )
      setLocation(bagLocation)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const locationSelect = (): ReactNode => {
    return (
      <div className="flex flex-col gap-y-0">
        <div className="flex flex-row items-center">
          <Button
            variant="link"
            size="sm"
            asChild
            className="rounded-full max-w-fit px-0 hover:bg-transparent hover:no-underline"
            onClick={() => handlePickupLocationClick()}>
            <div className="flex items-center">
              <span className="h5-bold capitalize text-textPrimary">
                Pick-Up Location
              </span>
            </div>
          </Button>
          <ChevronDown size={24} />
        </div>
        <h5 className="h5-regular text-gray-500">
          {getLocationDetails(selectedSite?.value)?.name || '-'}
        </h5>
      </div>
    )
  }

  return (
    <>
      <ContentContainer
        title=""
        className="content-container"
        hasTitleButton={false}
        hasSubtitle={true}
        subtitleContent={locationSelect()}
        onBack={() => {
          resetLocation()
          setSelectedSite({ name: '', value: '-' })
          setConfirmSelectedSite({ name: '', value: '' })
          router.back()
        }}
        contentClassName="px-6 pt-4 pb-9">
        <div className="gap-1">
          <h5 className="h5-bold text-textPrimary">Order Medications</h5>
          <div className="h6-regular text-grey-500">
            Shop prescription and over-the-counter medications.
          </div>
        </div>
        <SearchBar placeholder="Search" onSearch={handleSearch} />

        {medicineList?.length > 0 ? (
          <PharmacyOrderList
            medicines={medicineList}
            loading={isLoading}
            onSelect={handleProductSelect}
          />
        ) : (
          <NoSearchResults />
        )}

        {pagination && pagination.totalPages > 1 && (
          <ListPagination {...pagination} setCurrentPage={setCurrentPage} />
        )}
      </ContentContainer>
      <SelectLocationModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        site={selectedSite}
        setSite={handleChangeLocation}
      />

      <ChangeLocationConfirmationModal
        open={confirmLocationModalOpen}
        onOpenChange={setConfirmLocationModalOpen}
        onYes={handleConfirmLocationChange}
        onNo={() => setConfirmLocationModalOpen(false)}
        mode="medicine"
        listMode="bag"
      />

      <GenericModal
        open={isForceSiteModal}
        onOpenChange={setIsForceSiteModal}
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

export default PharmacyOrderspage
