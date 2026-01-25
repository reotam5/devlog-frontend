import { useMutation, useQuery } from "@apollo/client/react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { createPostMutation } from "../../helpers/graphql/mutations";
import { tagsQuery } from "../../helpers/graphql/queries";

export const usePostNewPage = () => {
  const [title, setTitle] = useState("");
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);
  const { data: tagsData, loading: isLoadingTags } = useQuery(tagsQuery);
  const [createPostMutationFunction] = useMutation(createPostMutation);
  const navigate = useNavigate();

  return {
    title,
    setTitle,
    tags: tagsData?.tags ?? [],
    isLoadingTags,
    selectedTagIds,
    setSelectedTagIds,
    onClickCreate: useCallback(async () => {
      const { data } = await createPostMutationFunction({
        variables: {
          createPostInput: {
            title: title.trim(),
            emoji: "📝",
            tagIds: selectedTagIds,
          },
        },
      });
      navigate({ to: `/log/${data?.createPost.id}` });
    }, [createPostMutationFunction, title, selectedTagIds, navigate]),
  };
};
