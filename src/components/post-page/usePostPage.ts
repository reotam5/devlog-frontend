import { useMutation, useQuery } from "@apollo/client/react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import type { PostQuery } from "../../helpers/graphql/generated/graphql";
import { createLogMutation, followUserMutation, unfollowUserMutation, updatePostMutation } from "../../helpers/graphql/mutations";
import { postQuery, tagsQuery } from "../../helpers/graphql/queries";
import { useAuth } from "../../hooks/useAuth";
import { Route } from "../../routes/log.$log_id";

export const usePostPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { log_id } = Route.useParams();
  const { data, loading, error, updateQuery } = useQuery(postQuery, {
    variables: {
      postId: Number(log_id),
      findLogByPostInput: {
        postId: Number(log_id),
      },
    },
    skip: !log_id,
  });

  const { data: tagsData } = useQuery(tagsQuery);
  const [updatePostMutationFunction, { loading: isSaving }] = useMutation(updatePostMutation);
  const [createLogMutationFunction] = useMutation(createLogMutation);
  const [followUserMutationFunction] = useMutation(followUserMutation);
  const [unfollowUserMutationFunction] = useMutation(unfollowUserMutation);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editTagIds, setEditTagIds] = useState<number[]>([]);

  useEffect(() => {
    if (data?.post) {
      setEditTitle(data.post.title);
      setEditTagIds(data.post.tags?.map((t) => t.id) ?? []);
    }
  }, [data?.post]);

  const isFollowing = data?.post?.user?.isFollowing ?? false;
  const authorId = data?.post?.user?.id;

  const onClickFollow = useCallback(async () => {
    if (!authorId) return;
    if (isFollowing) {
      await unfollowUserMutationFunction({
        variables: { userId: authorId },
        update: (cache) => {
          cache.modify({
            id: cache.identify({ __typename: 'OtherUser', id: authorId }),
            fields: {
              isFollowing: () => false,
              followerCount: (prev: number) => prev - 1,
            },
          });
        },
      });
    } else {
      await followUserMutationFunction({
        variables: { userId: authorId },
        update: (cache) => {
          cache.modify({
            id: cache.identify({ __typename: 'OtherUser', id: authorId }),
            fields: {
              isFollowing: () => true,
              followerCount: (prev: number) => prev + 1,
            },
          });
        },
      });
    }
  }, [authorId, isFollowing, followUserMutationFunction, unfollowUserMutationFunction]);

  return {
    isLoadingPage: loading,
    isErrorPage: !!error,

    id: data?.post?.id,
    emoji: data?.post?.emoji ?? "📝",
    title: data?.post?.title,
    username: data?.post?.user?.name,
    userImage: data?.post?.user?.picture ?? undefined,
    authorId: data?.post?.user?.id,
    avatarPosition: data?.post?.user?.avatarPosition,
    avatarPositionX: data?.post?.user?.avatarPositionX,
    avatarScale: data?.post?.user?.avatarScale,
    bio: data?.post?.user?.bio ?? "",
    updatedAt: data?.post?.updatedAt,
    isFollowing,
    onClickFollow,
    // tag: data?.post?.tag,

    tags: tagsData?.tags ?? [],
    postTags: data?.post?.tags ?? [],
    isEditing,
    setIsEditing,
    editTitle,
    setEditTitle,
    editTagIds,
    setEditTagIds,
    isSaving,

    totalLogCount: data?.logByPost?.totalCount ?? 0,
    logs: data?.logByPost?.logs ?? [],

    canCreateLog: user?.id === data?.post?.user?.id,

    onClickUser: useCallback(() => {
      if (data?.post?.user?.username) {
        navigate({ to: `/users/${data?.post?.user?.username}/posts` });
      }
    }, [data?.post?.user?.username, navigate]),

    onClickSave: useCallback(async () => {
      if (!log_id) return;
      await updatePostMutationFunction({
        variables: {
          updatePostInput: {
            id: Number(log_id),
            title: editTitle,
            tagIds: editTagIds,
          },
        },
      });
      setIsEditing(false);
    }, [log_id, editTitle, editTagIds, updatePostMutationFunction]),

    onClickCreateLog: useCallback(
      async (content: string) => {
        const { data } = await createLogMutationFunction({
          variables: {
            createLogInput: {
              content: content,
              postId: Number(log_id),
            },
          },
        });
        if (!data?.createLog) return;

        updateQuery((previousQueryResult) => {
          return {
            ...previousQueryResult,
            __typename: "Query",
            logByPost: {
              ...previousQueryResult.logByPost,
              __typename: "PaginatedLog",
              logs: [
                ...(previousQueryResult?.logByPost?.logs ?? []),
                {
                  ...data.createLog,
                  __typename: "Log",
                },
              ],
              totalCount: (previousQueryResult?.logByPost?.totalCount ?? 0) + 1,
            },
          } as PostQuery;
        });
      },
      [createLogMutationFunction, log_id, updateQuery]
    ),
  };
};
