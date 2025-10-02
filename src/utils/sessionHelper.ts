/*
 * Created Date: April 2nd 2025, 10:57:03 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

let showSessionExpiredModal: (() => void) | null = null

export const setGlobalShowModal = (callback: () => void) => {
  showSessionExpiredModal = callback
}

export const getGlobalShowModal = () => showSessionExpiredModal

export const triggerSessionExpiredModal = () => {
  const showModal = getGlobalShowModal()
  if (showModal) {
    showModal() // Trigger session expired modal globally
  }
}
