import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export const useHeaderComponent = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth0();
  const { login, user } = useAuth();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  return {
    onClickLogin: useCallback(async () => {
      await login();
    }, [login]),
    setTheme: useCallback((theme?: "light" | "dark" | "system") => {
      if (!theme) return;
    }, []),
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
      navigate({ to: `/user/${user?.id}` });
    }, [navigate, user]),
    isLoggedIn: isAuthenticated,
    user,
  };
};
