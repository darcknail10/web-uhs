import { ReactNode } from 'react'
import NominateUsernameForm from '@/components/layouts/forms/NominateUsernameForm'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const NomicateUsernamePage = () => {
  return <NominateUsernameForm />
}
NomicateUsernamePage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)
export default NomicateUsernamePage
