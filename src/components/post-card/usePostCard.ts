import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

export const usePostCard = (postId: string, userId: string) => {
  const navigate = useNavigate();

  return {
    onClickPostCard: useCallback(() => {
      navigate({ to: `/log/${postId}` });
    }, [navigate, postId]),
    onClickUser: useCallback(() => {
      navigate({ to: `/user/${userId}` });
    }, [navigate, userId]),
  };
};
