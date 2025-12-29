import { useMutation, useQuery } from "@apollo/client/react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import type { PostQuery } from "../../helpers/graphql/generated/graphql";
import { createLogMutation } from "../../helpers/graphql/mutations";
import { postQuery } from "../../helpers/graphql/queries";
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

  const [createLogMutationFunction] = useMutation(createLogMutation);

  return {
    isLoadingPage: loading,
    isErrorPage: !!error,

    id: data?.post?.id,
    emoji: data?.post?.emoji ?? "📝",
    title: data?.post?.title,
    username: data?.post?.user?.name,
    userImage: data?.post?.user?.picture,
    bio: data?.post?.user?.bio,
    updatedAt: data?.post?.updatedAt,

    totalLogCount: data?.logByPost?.totalCount ?? 0,
    logs: data?.logByPost?.logs ?? [],

    canCreateLog: user?.id === data?.post?.user?.id,

    onClickUser: useCallback(() => {
      navigate({ to: `/user/${data?.post?.user?.id}` });
    }, [data?.post?.user?.id, navigate]),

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
