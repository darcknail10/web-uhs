/*
 * Created Date: February 11th 2025, 12:17:19 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 10th 2025, 2:47:23 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

type AdminPharmacyTableColumns =
  | 'requestId'
  | 'patientNo'
  | 'patientName'
  | 'mobileNo'
  | 'site'
  | 'listOfMedicines'
  | 'status'
  | 'createdAt'

type AdminPharmacyOrderFulfillmentColumns =
  | 'pharmacyOrderId'
  | 'medicine'
  | 'orderedQty'
  | 'fulfilledQty'
  | 'price'
  | 'amount'

type AdminPharmacyOrderList = {
  data: AdminPharmacyOrder[]
  pagination: PaginationDetailsType
}

type AdminPharmacyOrder = {
  requestId: string
  requestNo: string
  patientNo: string
  patientName: string
  mobileNo: string
  site: AdminPharmacyOrderSiteType
  status: AdminPharmacyOrderStatusType
  listOfMedicines: string
  createdAt: string
}

type AdminPharmacyOrderSiteType = {
  id: number
  site: string
}

type AdminPharmacyOrderStatusType = {
  id: number
  status: string
}

type AdminPrescriptionFiles = {
  prescriptionFileId: number
  fileName: string
  fileNameUri: string
  blob: string
}

type AdminServiceRequestStatuses = {
  code: number
  description: string
}

interface AdminPharmacyDetails extends AdminPharmacyOrder {
  requestNo: string
  seniorCitezendOrPWDFileName: string
  seniorCitezendOrPWDUri: string
  orderDetails: AdminPharmacyOrderFulfillment[]
  prescriptionFiles: AdminPrescriptionFiles[]
  serviceRequestStatuses: AdminServiceRequestStatuses[]
  totalAmount: string
  cashDiscount: string
  amountDue: string
  vat: string
  totalAmountDue: string
  scpwdDiscount: number
  status: AdminPharmacyOrderStatusType
  customerType: string
  notes: string
  posNo: string
  scpwdId: string
  site: string
}

type AdminPharmacyOrderFulfillment = {
  price(price: number): React.ReactNode
  pharmacyOrderId: number
  medicine: string
  orderedQty: number
  fulfilledQty: number
  amount: number
}

type PharmacySiteType = 'cebu' | 'mandaue' | 'medmall'

type GetProductDetailsResponseType = {
  data: ProductDetailType
  message: string
  hasData: boolean
}

type ProductDetailType = {
  productCode: string
  brandName: string
  genericName: string
  productGroup: string
  unitOfMeasure: string
  price: number
  netOfVat: number
  imageUrl: string
  location: string
  isVattable: boolean
  canSeniorDiscount: boolean
  canPwdDiscount: boolean
  isPrescriptionRequired: boolean
  qty: number
}

type PharmacyRequestDetailResponseType = {
  serviceRequest?: ServiceRequestType
  orderDetails: PharmacyOrderType[]
  fulfilledOrders: PharmacyOrderType[]
  orderSummary: OrderSummaryType
  notes: string
}

type PharmacyRequestDetailsRequestType = {
  serviceRequestId: string
}

type ServiceRequestType = {
  serviceRequestId: number
  description: string
  schedule: string
  siteCode: string
  requestNo: string
  posNumber: string | null
  posNo?: string
  status: string
  serviceType: number
  iconUrl: string
  location?: string
  createdDate?: string
}

type PharmacyOrderType = {
  pharmacyOrderId: number
  medicine: string
  orderedQty: number
  amount: number
  price: number
}

type OrderSummaryType = {
  totalAmount: number
  cashDiscount: number
  seniorOrPwdDiscount?: number
  amountDue: number
  vat: number
  totalAmountDue: number
  totalOrder?: number
}

type AdminOrderFulfillmentForm = {
  customerType: string
  discountId: string
  note: string
  fulfillmentStatus: number
  posNo: string
  site: string
}

interface GetMedicineOrdersResponseType extends PaginationDetailsType {
  data: AdminPharmacyOrder[]
}

type PharmarcyOrderResponseType = {
  data: AdminPharmacyDetails
}

type AdminUpdatePharmacyOrderResponseType = {
  data: null | string
  isSuccess: boolean
  errorMessage: string
}

type AdminPharmacyMedicineUpdateType = {
  pharmacyOrderId: number
  fulfilledQuantity: number
}

type AdminPharmacyUpdateType = {
  requestId: number
  status: number
  customerType: string
  scpwdIdNo: string
  note: string
  medicines: AdminPharmacyMedicineUpdateType[]
  posNo: string
}

type AddToBagRequestType = {
  location: string
  productCode: string
  qty: number
}

type AddToBagResponseType = {
  success: boolean
  message: string
  hasData: boolean
  data: BagItemType[]
}

type UpdateProductInBagResponseType = {
  success: boolean
  message: string
  hasData: boolean
}

type DeleteProductsInBagResponseType = {
  success: boolean
  message: string
  hasData: boolean
}

type UpdateProductInBagParamsType = {
  site: PharmacySiteType
  productCode: string
  qty: number
}

type GetCheckoutItemsResponseType = {
  data: CheckoutItemType
  message: string
  hasData: boolean
}

type CheckoutItemType = {
  address?: string
  contact?: string
  storeHours?: string
  totalOrder: number
  cashDiscount: number
  seniorOrPwdDiscount: number
  amountDue: number
  vat: number
  totalAmountDue: number
  orders: CheckoutOrderItemType[]
}

type CheckoutOrderItemType = {
  qty: number
  subTotal: number
  productCode: string
  brandName: string
  genericName: string
  productGroup: string
  unitOfMeasure: string
  price: number
  netOfVat: number
  imageUrl: string
  location: string
  isVattable: boolean
  canSeniorDiscount: boolean
  canPwdDiscount: boolean
  isPrescriptionRequired: boolean
}

type AdminPharmacyTableColumns =
  | 'id'
  | 'accountNo'
  | 'name'
  | 'mobile'
  | 'site'
  | 'medicines'
  | 'status'

type AdminPharmacyOrderFulfillmentColumns =
  | 'medicine'
  | 'quantity'
  | 'fulfilledQty'
  | 'price'
  | 'amount'

type AdminPharmacyOrderList = {
  data: AdminPharmacyOrder[]
  pagination: PaginationDetailsType
}

type AdminPharmacyOrder = {
  id: string
  name: string
  mobile: string
  site: string
  status: string
  accountNo: string
  medicines: string[]
}

type AdminPharmacyOrderFulfillment = {
  medicine: string
  quantity: number
  fulfilledQty?: number
  price: number
  amount?: number
}

type AdminOrderFulfillmentForm = {
  customerType: string
  posNo: string
  note: string
  fulfillmentStatus: string
}

type PharmacyOrderDetailType = {
  qty: number
  fulfilledQuantity: number
  subTotal: number
  productCode: string
  brandName: string
  genericName: string
  productGroup: string
  unitOfMeasure: string
  price: number
  netOfVat: number
  imageUrl: string
  location: string
  isVattable: boolean
  canSeniorDiscount: boolean
  canPwdDiscount: boolean
  isPrescriptionRequired: boolean
}

interface GetPharmacyOrderResponseType
  extends PharmacyRequestDetailResponseType {
  orderDetails: PharmacyOrderDetailType[]
  fulfilledOrders: PharmacyOrderDetailType[]
  summary: OrderSummaryType
  amountPaid: number
  resolveDate?: Date
}

type SubmitDiagnosticCheckoutParamsType = {
  site: string | undefined
  productCodes: string[]
  hasDiscount?: boolean
  note?: string
  prescriptionFiles?: Asset[]
  idFile?: Asset
}
type SubmitPharmacyCheckoutParamsType = {
  site: PharmacySiteType
  productCodes: string[]
  hasDiscount?: boolean
  note?: string
  prescriptionFiles?: Asset[]
  idFile?: Asset
}

type SubmitDiagnosticCheckoutResponseType = {
  success: boolean
  data?: SubmitCheckoutDataType
  message: string
  hasData: boolean
  requestId: string
}

type SubmitPharmacyCheckoutResponseType = {
  success: boolean
  data?: SubmitCheckoutDataType
  message: string
  hasData: boolean
  requestId: string
}

type AdminRecomputeOrderSummaryRequestType = {
  customerType: string
  requestNo: string
  orders: Order[]
}

type Order = {
  pharmacyOrderId: number
  fulfilledQty: number
}

type AdminRecomputeOrderSummaryResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: AdminOrderSummary | null
}

type AdminOrderSummary = {
  totalAmount: number
  cashDiscount: number
  scpwdDiscount: number
  amountDue: number
  vat: number
  totalAmountDue: number
}

type AdminPharmaTableSearchFilterForm = {
  requestNo: string
  patientName: string
  site: string[]
  status: string
}

type AdminPharmacyFiltersResponseType = {
  isSuccess: boolean
  errorMessage: null
  data: AdminPharmacyFilterData | null
}

type AdminPharmacyFilterData = {
  sites: AdminPharmacyFilterSiteType[]
  statuses: AdminPharmacyFilterStatusType[]
}

type AdminPharmacyFilterSiteType = {
  id: number
  site: string
}

type AdminPharmacyFilterStatusType = {
  id: number
  status: string
}
