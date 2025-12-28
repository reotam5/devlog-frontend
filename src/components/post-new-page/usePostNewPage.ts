import { useMutation } from "@apollo/client/react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { createPostMutation } from "../../helpers/graphql/mutations";

export const usePostNewPage = () => {
  const [title, setTitle] = useState("");
  const [createPostMutationFunction] = useMutation(createPostMutation);
  const navigate = useNavigate();

  return {
    title,
    setTitle,
    onClickCreate: useCallback(async () => {
      const { data } = await createPostMutationFunction({
        variables: {
          createPostInput: {
            title: title.trim(),
            emoji: "📝",
          },
        },
      });
      navigate({ to: `/log/${data?.createPost.id}` });
    }, [createPostMutationFunction, title, navigate]),
  };
};
