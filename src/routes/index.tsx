import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
  loader: () => {
    throw redirect({ to: '/home/trending' })
  }
})

function RouteComponent() {
  return <></>
}
