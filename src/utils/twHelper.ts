/*
 * Created Date: December 26th 2024, 3:57:35 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: December 26th 2024, 4:00:02 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import clsx, { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function mergeClassNames(...classNames: ClassValue[]) {
  return twMerge(clsx(classNames))
}
