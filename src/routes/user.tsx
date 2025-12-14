import { createFileRoute, Outlet } from '@tanstack/react-router'
import PageLayout from '../components/page-layout/PageLayout'

export const Route = createFileRoute('/user')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <PageLayout>
        <Outlet />
      </PageLayout>
    </>
  )
}

