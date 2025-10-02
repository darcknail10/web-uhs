/*
 * Created Date: January 30th 2025, 4:07:13 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 18th 2025, 3:02:35 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

type ResendOtpResponseType = {
  isOtpSent: boolean
  otpID: string
  message: string
  hasData: boolean
  success: boolean
}

type GenerateCheckoutUrlResponseType = {
  success: boolean
  checkoutUrl: string | null
}
