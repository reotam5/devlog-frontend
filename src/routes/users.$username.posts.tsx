import { createFileRoute } from '@tanstack/react-router'
import { useProfilePage } from '../components/profile-page/useProfilePage'
import PostCard from '../components/post-card/PostCard'
import PostCardSkeleton from '../components/post-card-skeleton/PostCardSkeleton'
import { useEffect, useRef } from 'react'
import { Spinner } from '@fluentui/react-components'

export const Route = createFileRoute('/users/$username/posts')({
    component: PostsRoute,
})

function PostsRoute() {
    const { posts, isLoadingPosts, hasMore, loadMore, isFetchingMore } = useProfilePage()
    const loaderRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isFetchingMore) {
                    loadMore()
                }
            },
            { threshold: 1.0 }
        )

        if (loaderRef.current) {
            observer.observe(loaderRef.current)
        }

        return () => observer.disconnect()
    }, [hasMore, isFetchingMore, loadMore])

    if (isLoadingPosts) {
        return (
            <>
                {Array.from({ length: 5 }).map((_, index) => (
                    <PostCardSkeleton key={index} />
                ))}
            </>
        )
    }

    return (
        <>
            {posts.map((post: any, index: number) => (
                <PostCard key={index} hideAuthor post={post} />
            ))}
            <div
                ref={loaderRef}
                style={{
                    height: '20px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '20px',
                    gridColumn: '1 / -1'
                }}
            >
                {isFetchingMore && <Spinner size="medium" />}
            </div>
        </>
    )
}
