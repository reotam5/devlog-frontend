import { useMutation, useQuery } from "@apollo/client/react";
import { useCallback, useState } from "react";
import type { CommentByLogQuery } from "../../helpers/graphql/generated/graphql";
import { createCommentMutation } from "../../helpers/graphql/mutations";
import { commentsQuery } from "../../helpers/graphql/queries";

export const usePostSection = (log_id: string) => {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const { data, updateQuery } = useQuery(commentsQuery, {
    skip: !showReplies && !showReplyInput,
    variables: {
      findCommentByLogInput: {
        logId: Number(log_id),
        offset: 0,
      },
    },
  });
  const [createCommentMutationFunction] = useMutation(createCommentMutation);

  return {
    showReplies,
    setShowReplies,
    showReplyInput,
    setShowReplyInput,
    comments: data?.commentByLog?.comments || [],
    totalCommentCount: data?.commentByLog?.totalCount || 0,
    onClickReply: useCallback(
      async (text: string) => {
        const { data } = await createCommentMutationFunction({
          variables: {
            createCommentInput: {
              logId: Number(log_id),
              content: text,
            },
          },
        });

        const created = data?.createComment;
        if (!created) return;
        setShowReplies(true);

        updateQuery((previousQueryResult) => {
          return {
            __typename: "Query",
            commentByLog: {
              ...previousQueryResult.commentByLog,
              __typename: "PaginatedComment",
              comments: [
                ...(previousQueryResult?.commentByLog?.comments ?? []),
                {
                  ...created,
                  __typename: "Comment",
                },
              ],
              totalCount:
                (previousQueryResult?.commentByLog?.totalCount ?? 0) + 1,
            },
          } as CommentByLogQuery;
        });
      },
      [createCommentMutationFunction, log_id, updateQuery]
    ),
  };
};
