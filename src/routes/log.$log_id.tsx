import { createFileRoute } from '@tanstack/react-router'
import PostPage from '../components/post-page/PostPage'

export const Route = createFileRoute('/log/$log_id')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PostPage />
  )
}
