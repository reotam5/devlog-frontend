import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { useAuth } from "../../hooks/useAuth";

export const useHeaderComponent = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth0();
  const { login } = useAuth();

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
    isLoggedIn: isAuthenticated,
    user,
  };
};
