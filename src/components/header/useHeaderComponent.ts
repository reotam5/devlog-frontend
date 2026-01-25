import { useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export const useHeaderComponent = () => {
  const navigate = useNavigate();
  const { login, logout, user, isLoggedIn } = useAuth();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  return {
    onClickLogin: useCallback(async () => {
      await login();
    }, [login]),
    onClickLogout: useCallback(() => {
      logout();
    }, [logout]),
    onClickSettings: useCallback(() => {
      if (user?.username) {
        navigate({ to: `/users/${user.username}/settings` });
      }
    }, [navigate, user]),
    onClickSearch: useCallback(() => {
      navigate({ to: "/home/search" });
    }, [navigate]),
    onClickLogo: useCallback(() => {
      navigate({ to: "/" });
    }, [navigate]),
    onClickCreatePost: useCallback(() => {
      setIsCreatePostOpen(true);
    }, []),
    onCloseCreatePost: useCallback(() => {
      setIsCreatePostOpen(false);
    }, []),
    isCreatePostOpen,
    onClickAvatar: useCallback(() => {
      console.log('onClickAvatar called, user:', user);
      if (user?.username) {
        console.log('Navigating to user profile:', user.username);
        navigate({ to: `/users/${user.username}/posts` });
      } else {
        console.warn('Cannot navigate: user.username is missing');
      }
    }, [navigate, user]),
    isLoggedIn,
    user,
  };
};
