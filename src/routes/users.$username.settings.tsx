import { createFileRoute } from '@tanstack/react-router'
import SettingsTab from '../components/profile-page/SettingsTab'
import { useProfilePage } from '../components/profile-page/useProfilePage'

export const Route = createFileRoute('/users/$username/settings')({
    component: SettingsRoute,
})

function SettingsRoute() {
    const { isMe } = useProfilePage()

    // If user tries to access settings of another user, don't show anything (or we could redirect)
    if (!isMe) {
        return null
    }

    return <SettingsTab />
}
