/*
 * Created Date: February 4th 2025, 6:52:44 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { debounce } from 'lodash'
import { Trash2Icon } from 'lucide-react'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import BagItemToggleGroupMultiple from '@/components/ui/input/PharmacyBagItemToggleGroupMultiple'
import SkeletonCard from '@/components/ui/loader/SkeletonCard'
import MyBagEmptyState from '@/components/ui/placeholder/MyBagEmptyState'
import BuildingIcon from '@/public/icons/self-service/building-circle.svg'
import PillIcon from '@/public/icons/self-service/pill-circle.svg'
import {
  deleteProductsInBag,
  updateProductInBag,
} from '@/services/pharmacyService'
import { useBagStore } from '@/state/useBagStore'
import { useLocationStore } from '@/state/useLocationStore'
import { GENERIC_ERROR_MESSAGE, PAGE_URL } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

const MyBagPage: FC = () => {
  const router = useRouter()
  const previousQuantities = useRef<Map<string, number>>(new Map())
  const { location, getLocationDetails } = useLocationStore()
  const [checkoutItem, setCheckoutItem] = useState<BagItemType[]>()
  const [grandTotal, setGrandTotal] = useState<number>(0)
  const {
    resetPharmacyBag,
    updateItemInBag,
    removeItemInBag,
    bagItems,
    isPharmacyBagLoading,
  } = useBagStore()

  const mergeCheckoutItems = (
    bagItems: BagItemType[],
    prevCheckoutItems?: BagItemType[],
  ): BagItemType[] => {
    return bagItems.map(item => {
      const existingItem = prevCheckoutItems?.find(
        prev => prev.productCode === item.productCode,
      )
      return existingItem
        ? { ...item, isSelected: existingItem.isSelected }
        : item
    })
  }

  useEffect(() => {
    if (location !== '-') {
      setCheckoutItem(prevCheckoutItems =>
        mergeCheckoutItems(bagItems, prevCheckoutItems),
      )
    }
  }, [location, bagItems])

  const handleUpdateCheckoutItem = (updatedCheckoutItems: BagItemType[]) => {
    setCheckoutItem(updatedCheckoutItems)
  }

  /* Setting-up grand total based on selected items */
  const computeGrandTotal = (bagItem: BagItemType[]) => {
    const selectedItems = bagItem?.filter(item => item.isSelected)

    if (selectedItems) {
      const totalAmount = selectedItems?.reduce(
        (sum, item) => sum + (item?.subTotal ?? 0),
        0,
      )

      setGrandTotal(totalAmount ?? 0)
    }
  }
  useEffect(() => {
    if (!checkoutItem) return

    /* Computes all selected item in my bag */
    computeGrandTotal(checkoutItem)

    // handling if quantity of item was updated
    const currentQuantities = new Map<string, number>()
    checkoutItem.forEach(item =>
      currentQuantities.set(item.productCode!, item.quantity),
    )

    if (previousQuantities.current.size > 0) {
      currentQuantities.forEach((quantity, id) => {
        if (previousQuantities.current.get(id) !== quantity) {
          previousQuantities.current.set(id, quantity)
          debouncedQuantityChange(id, quantity, checkoutItem)
        }
      })
    } else {
      previousQuantities.current = new Map(currentQuantities)
    }

    // Remove bag items if checkout item has no length
    if (checkoutItem.length === 0) resetPharmacyBag()
  }, [checkoutItem])

  const debouncedQuantityChange = useCallback(
    debounce((id: string, quantity: number, checkoutItem: BagItemType[]) => {
      if (location !== '-') {
        updateBagItem(id, quantity, location as PharmacySiteType, checkoutItem)
      }
    }, 1000),
    [location],
  )

  const updateBagItem = async (
    productCode: string,
    quantity: number,
    location: PharmacySiteType,
    bagItem: BagItemType[],
  ) => {
    try {
      const payload = {
        site: location,
        productCode,
        qty: quantity,
      }

      const { success, message } = await updateProductInBag(payload)
      const product = bagItem?.find(item => item.productCode === productCode)
      if (success) {
        toast.success(message)
        if (product) {
          updateItemInBag(productCode, quantity)
        }
      } else {
        toast.error(message)
      }
    } catch (error) {
      console.error('updateBagItem error: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
    }
  }

  const handleRemoveCartItem = async () => {
    const selectedItems = (checkoutItem ?? [])
      .filter(item => item.isSelected)
      .map(item => item.productCode)
      .filter((code): code is string => code !== undefined)

    if (selectedItems.length > 0) {
      try {
        const { success, message } = await deleteProductsInBag(
          location as PharmacySiteType,
          selectedItems,
        )
        if (success) {
          toast.success(message)
          removeItemInBag(selectedItems)
        } else {
          toast.error(message)
        }
      } catch (error) {
        console.error('removeBagItem error: ', error)
        toast.error(GENERIC_ERROR_MESSAGE)
      }
    }
  }
  const handleCheckout = async () => {
    const productCodes =
      checkoutItem
        ?.filter(item => item.isSelected)
        .map(item => item.productCode)
        .filter((code): code is string => code !== undefined) ?? []

    if (productCodes.length > 0) {
      await router.push({
        pathname: PAGE_URL.MY_PHARMACY_BAG_CHECKOUT,
        query: { productCodes: productCodes },
      })
    } else {
      toast.error('Please select at least one item to checkout.')
    }
  }

  const renderCartDeleteButton = (): ReactNode => {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center gap-2 text-red-500 hover:bg-transparent disabled:text-gray-500"
        disabled={checkoutItem?.filter(item => item.isSelected).length === 0}
        onClick={handleRemoveCartItem}>
        <Trash2Icon size={20} />
      </Button>
    )
  }

  return (
    <ContentContainer
      title="My Bag"
      className="max-w-[560px] min-h-[684px]"
      hasTitleButton={true}
      titleCustomButton={renderCartDeleteButton()}
      hasSubtitle={false}
      contentClassName="px-6 pt-4 pb-9">
      {isPharmacyBagLoading ? (
        <SkeletonCard />
      ) : (
        <div className="flex flex-col gap-4">
          {(checkoutItem?.length ?? 0) > 0 ? (
            <>
              <div className="flex flex-row items-center gap-3">
                <Image
                  src={BuildingIcon}
                  alt="pill-icon"
                  width={40}
                  objectFit="contain"
                />
                <div className="flex flex-col">
                  <p className="h6 font-bold text-textPrimary">Site</p>
                  <p className="h6 text-textPrimary">
                    {getLocationDetails(location)?.name}
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center gap-3">
                <Image
                  src={PillIcon}
                  alt="pill-icon"
                  width={40}
                  objectFit="contain"
                />
                <p className="h6 font-bold text-textPrimary">
                  List of Products
                </p>
              </div>
              <hr className="border border-bagDivider w-2/3 mx-auto" />

              <BagItemToggleGroupMultiple
                value={checkoutItem}
                onSelectChange={handleUpdateCheckoutItem}
              />
            </>
          ) : (
            <MyBagEmptyState />
          )}

          <div className="flex flex-col gap-3 place-content-end">
            <div className="flex flex-row justify-between items-start">
              <div className="flex flex-row items-center gap-1">
                <p className="h5-semibold text-textPrimary">Amount to pay</p>
                <span className="caption-regular text-gray-500">
                  &#40;incl. VAT&#41;
                </span>
              </div>
              <p className="h4 font-bold">{formatAmount(grandTotal)}</p>
            </div>
            <Button
              size="lg"
              className="w-full capitalize rounded-xl font-bold"
              disabled={
                checkoutItem === undefined ||
                checkoutItem?.filter(item => item.isSelected).length === 0
              }
              onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </ContentContainer>
  )
}

export default MyBagPage
