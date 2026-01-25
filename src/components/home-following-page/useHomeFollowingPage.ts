import { useQuery } from "@apollo/client/react";
import { useCallback, useMemo, useState } from "react";
import { followingPostsQuery } from "../../helpers/graphql/queries";

export const useHomeFollowingPage = () => {
    const { data, loading, fetchMore } = useQuery(followingPostsQuery, {
        variables: {
            limit: 10,
            offset: 0,
        },
        notifyOnNetworkStatusChange: true,
    });

    const posts = useMemo(() => data?.followingPosts?.posts ?? [], [data]);
    const totalCount = data?.followingPosts?.totalCount ?? 0;

    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const hasMore = posts.length < totalCount;

    const loadMore = useCallback(async () => {
        if (loading || isFetchingMore || !hasMore) return;

        setIsFetchingMore(true);
        try {
            await fetchMore({
                variables: {
                    offset: posts.length,
                },
                updateQuery: (prev, { fetchMoreResult }) => {
                    if (!fetchMoreResult) return prev;
                    return {
                        followingPosts: {
                            ...prev.followingPosts,
                            posts: [
                                ...prev.followingPosts.posts,
                                ...fetchMoreResult.followingPosts.posts,
                            ],
                        },
                    };
                },
            });
        } finally {
            setIsFetchingMore(false);
        }
    }, [fetchMore, hasMore, isFetchingMore, loading, posts.length]);

    return {
        posts,
        isLoading: loading,
        hasMore,
        loadMore,
    };
};
