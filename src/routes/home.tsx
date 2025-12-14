import { createFileRoute, Outlet, useLocation, useNavigate } from '@tanstack/react-router'
import HomeSubHeader from '../components/home-sub-header/HomeSubHeader'
import PageLayout from '../components/page-layout/PageLayout'

export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSelectTab = (tab: string) => {
    navigate({ to: tab })
  }

  const selectedTab = location.pathname

  return (
    <>
      <HomeSubHeader
        onSelectTab={handleSelectTab}
        selectedTab={selectedTab}
      />
      <PageLayout>
        <Outlet />
      </PageLayout>
    </>
  )
}
