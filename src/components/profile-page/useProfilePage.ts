import { useMutation, useQuery } from "@apollo/client/react";
import { postsByUserQuery, userByUsernameQuery } from "../../helpers/graphql/queries";
import { followUserMutation, unfollowUserMutation } from "../../helpers/graphql/mutations";
import { useState, useCallback, useMemo } from "react";

import { useAuth } from "../../hooks/useAuth";
import { Route } from "../../routes/users.$username";

export const useProfilePage = () => {
  const { username } = Route.useParams();
  const { user: loggedInUser } = useAuth();

  const { data: userData, error } = useQuery(userByUsernameQuery, {
    skip: !username,
    variables: {
      username: username,
    },
  });

  const user = userData?.userByUsername;
  const userId = user?.id;

  const [followUserMutationFunction] = useMutation(followUserMutation);
  const [unfollowUserMutationFunction] = useMutation(unfollowUserMutation);

  const [isFollowDialogOpen, setIsFollowDialogOpen] = useState(false);
  const [followDialogTab, setFollowDialogTab] = useState<"followers" | "following">("followers");

  const { data: postsByUser, loading, fetchMore } = useQuery(postsByUserQuery, {
    skip: !userId,
    variables: {
      userId: userId!,
      limit: 5,
      offset: 0,
    },
    notifyOnNetworkStatusChange: true,
  });

  // ... (existing code for posts pagination) ...
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const posts = useMemo(() => postsByUser?.postByUser?.posts ?? [], [postsByUser]);
  const totalCount = postsByUser?.postByUser?.totalCount ?? 0;
  const hasMore = posts.length < totalCount;

  const loadMore = useCallback(async () => {
    // ... (existing loadMore logic, kept same) ...
    if (loading || isFetchingMore || !hasMore) return;

    setIsFetchingMore(true);
    try {
      await fetchMore({
        variables: {
          offset: posts.length,
        },
        updateQuery: (prev: any, { fetchMoreResult }: { fetchMoreResult?: any }) => {
          if (!fetchMoreResult) return prev;
          return {
            postByUser: {
              ...prev.postByUser,
              posts: [
                ...prev.postByUser.posts,
                ...fetchMoreResult.postByUser.posts,
              ],
            },
          };
        },
      });
    } finally {
      setIsFetchingMore(false);
    }
  }, [fetchMore, hasMore, isFetchingMore, loading, posts.length]);

  const isFollowing = user?.isFollowing ?? false;
  const followerCount = user?.followerCount ?? 0;
  const followingCount = user?.followingCount ?? 0;

  const onClickFollow = useCallback(async () => {
    if (!userId) return;
    if (isFollowing) {
      await unfollowUserMutationFunction({
        variables: { userId: userId },
        update: (cache) => {
          cache.modify({
            id: cache.identify({ __typename: 'OtherUser', id: userId }),
            fields: {
              isFollowing: () => false,
              followerCount: (prev: number) => prev - 1,
            },
          });
        },
      });
    } else {
      await followUserMutationFunction({
        variables: { userId: userId },
        update: (cache) => {
          cache.modify({
            id: cache.identify({ __typename: 'OtherUser', id: userId }),
            fields: {
              isFollowing: () => true,
              followerCount: (prev: number) => prev + 1,
            },
          });
        },
      });
    }
  }, [userId, isFollowing, followUserMutationFunction, unfollowUserMutationFunction]);

  const openFollowers = () => {
    setFollowDialogTab("followers");
    setIsFollowDialogOpen(true);
  };

  const openFollowing = () => {
    setFollowDialogTab("following");
    setIsFollowDialogOpen(true);
  };

  return {
    isErrorPage: !!error,
    userId: userId,
    name: user?.name,
    username: user?.username,
    bio: user?.bio,
    picture: user?.picture,
    banner: user?.banner,
    bannerPosition: user?.bannerPosition,
    bannerPositionX: user?.bannerPositionX,
    bannerScale: user?.bannerScale,
    avatarPosition: user?.avatarPosition,
    avatarPositionX: user?.avatarPositionX,
    avatarScale: user?.avatarScale,

    followerCount,
    followingCount,
    isFollowing,

    posts,
    isLoadingPosts: loading && posts.length === 0,
    isFetchingMore,
    hasMore,
    loadMore,
    isMe: loggedInUser?.id === userId,
    onClickFollow,

    isFollowDialogOpen,
    setIsFollowDialogOpen,
    followDialogTab,
    openFollowers,
    openFollowing,
  };
};
