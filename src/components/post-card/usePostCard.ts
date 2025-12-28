import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

export const usePostCard = () => {
  const navigate = useNavigate();

  return {
    onClickPostCard: useCallback(
      (postId: string) => {
        navigate({ to: `/log/${postId}` });
      },
      [navigate]
    ),
    onClickUser: useCallback(
      (userId: string) => {
        navigate({ to: `/profile/${userId}` });
      },
      [navigate]
    ),
  };
};
