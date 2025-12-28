import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { useAuth } from "../../hooks/useAuth";

export const useHeaderComponent = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth0();
  const { login, user } = useAuth();

  return {
    onClickLogin: useCallback(async () => {
      await login();
    }, [login]),
    setTheme: useCallback((theme?: "light" | "dark" | "system") => {
      if (!theme) return;
    }, []),
    onClickSearch: useCallback(() => {
      // Implement search click behavior
    }, []),
    onClickLogo: useCallback(() => {
      navigate({ to: "/" });
    }, [navigate]),
    onClickCreatePost: useCallback(() => {
      navigate({ to: "/log/new" });
    }, [navigate]),
    onClickAvatar: useCallback(() => {
      navigate({ to: `/user/${user?.id}` });
    }, [navigate, user]),
    isLoggedIn: isAuthenticated,
    user,
  };
};
