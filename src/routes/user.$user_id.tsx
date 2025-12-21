import { createFileRoute } from '@tanstack/react-router'
import ProfilePage from '../components/profile-page/ProfilePage'

export const Route = createFileRoute('/user/$user_id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ProfilePage />
}
