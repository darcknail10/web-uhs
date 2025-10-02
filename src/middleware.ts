/*
 * Created Date: January 20th 2025, 11:55:23 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: September 1st 2025, 1:52:56 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import {
  ADMIN_PAGE_URL,
  ADMIN_ROLES_TO_ROUTES,
  ALLOWED_ADMIN_ROLES,
  PAGE_URL,
  ROLE,
  UHS_SESSION,
} from '@/utils/fixtures'

import { DOCTOR_PORTAL_URL } from './fixtures/doki'

// specify protected and public routes
const publicRoutes = [
  PAGE_URL.LOGIN,
  PAGE_URL.REGISTER,
  PAGE_URL.ACCOUNT_RECOVERY,
  PAGE_URL.VERIFY_OTP,
  PAGE_URL.RESET_PASSWORD_LINK,
  PAGE_URL.EXPIRED_RESET_PASSWORD_LINK,
  PAGE_URL.TERMS_AND_CONDITIONS,
  PAGE_URL.DELETE_PROFILE,
  DOCTOR_PORTAL_URL.TERMS_AND_CONDITIONS,
]
const userVerificationRoute = [PAGE_URL.LOGIN, PAGE_URL.ACCOUNT_RECOVERY]

//const adminAccountRoutes = Object.values(ADMIN_PAGE_URL)
const adminAccountRoutes = [
  ADMIN_PAGE_URL.NOTIFICATIONS,
  ADMIN_PAGE_URL.ACCOUNT_DETAILS,
  ADMIN_PAGE_URL.VERIFY_OTP,
  ADMIN_PAGE_URL.CHANGE_EMAIL,
  ADMIN_PAGE_URL.CHANGE_MOBILE,
  ADMIN_PAGE_URL.CHANGE_PASSWORD,
]

const isMaintenanceMode = false

export default async function middleware(req: NextRequest) {
  // check if the current route is protected or public
  const path: string = req.nextUrl.pathname
  const isPublicRoute: boolean = publicRoutes.includes(path)
  const isUserVerificationRoute: boolean = userVerificationRoute.includes(path)
  const cookie = (await cookies()).get(UHS_SESSION)?.value
  const session = cookie ? JSON.parse(cookie as string) : {}

  // redirect to /login if the user is not authenticated
  if (!isPublicRoute && !session?.user) {
    return NextResponse.redirect(new URL(PAGE_URL.LOGIN, req.nextUrl))
  }

  /* prevent access to nominate username page if the user already have a username */
  if (session?.user?.username && path === PAGE_URL.NOMINATE_USERNAME) {
    return NextResponse.redirect(new URL(PAGE_URL.HOME, req.nextUrl))
  }

  // redirect to home page if logged-in user accesses user verification pages
  if (isUserVerificationRoute && session?.user) {
    return NextResponse.redirect(new URL(PAGE_URL.HOME, req.nextUrl))
  }

  // redirect to patient home page if not admin role
  if (
    path.includes('/admin') &&
    !ALLOWED_ADMIN_ROLES.includes(session?.user?.role)
  ) {
    return NextResponse.redirect(new URL(PAGE_URL.HOME, req.nextUrl))
  }

  // non-doctor user tries to access DOKi
  if (
    path.includes(DOCTOR_PORTAL_URL.HOME) &&
    session?.user?.role !== ROLE.DOCTOR
  ) {
    return NextResponse.redirect(new URL(PAGE_URL.HOME, req.nextUrl))
  }

  // redirect to admin to admin home page
  if (
    !path.includes('/admin') &&
    ALLOWED_ADMIN_ROLES.includes(session?.user?.role)
  ) {
    return NextResponse.redirect(new URL(ADMIN_PAGE_URL.HOME, req.nextUrl))
  }

  // checks current path it matches in all allowed routes based on role. otherwise, redirect back to admin home page
  // i.e. dtr_admin role must only access paths with /admin and /dtr-admission
  if (path.includes('/admin/') && ADMIN_ROLES_TO_ROUTES[session?.user?.role]) {
    const allowedRoutes = ADMIN_ROLES_TO_ROUTES[session?.user?.role]
    if (
      !allowedRoutes.every(allowedPath => path.startsWith(allowedPath)) &&
      !adminAccountRoutes.includes(path)
    ) {
      return NextResponse.redirect(new URL(PAGE_URL.HOME, req.nextUrl))
    }
  }

  if (isMaintenanceMode && !req.nextUrl.pathname.startsWith('/maintenance')) {
    return NextResponse.redirect(new URL('/maintenance', req.url))
  }

  return NextResponse.next()
}

// Routes Middleware should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.[png|svg]$).*)'],
}
