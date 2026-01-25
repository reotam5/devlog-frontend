import { createFileRoute, Outlet } from '@tanstack/react-router'
import PageLayout from '../components/page-layout/PageLayout'
import { use } from 'react'
import { tokens } from '@fluentui/react-components'

export const Route = createFileRoute('/user')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <PageLayout color={tokens.colorNeutralBackground1}>
        <Outlet />
      </PageLayout>
    </>
  )
}

