import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

export const usePostCard = (postId: string, username: string) => {
  const navigate = useNavigate();

  return {
    onClickPostCard: useCallback(() => {
      navigate({ to: `/log/${postId}` });
    }, [navigate, postId]),
    onClickUser: useCallback(() => {
      if (username) {
        navigate({ to: `/users/${username}/posts` });
      }
    }, [navigate, username]),
  };
};
