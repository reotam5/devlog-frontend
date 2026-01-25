import { createFileRoute, Outlet } from '@tanstack/react-router'
import ProfilePage from '../components/profile-page/ProfilePage'

export const Route = createFileRoute('/users/$username')({
    component: ProfileLayout,
})

function ProfileLayout() {
    return (
        <ProfilePage>
            <Outlet />
        </ProfilePage>
    )
}
