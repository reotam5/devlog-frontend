import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/$user_id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/user/$user_id"!</div>
}
