import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/users/$username/')({
    beforeLoad: ({ params }) => {
        throw redirect({
            to: '/users/$username/posts',
            params: { username: params.username },
        })
    },
})
