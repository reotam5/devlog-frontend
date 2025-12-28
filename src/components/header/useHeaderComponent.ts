import { useAuth0 } from "@auth0/auth0-react";
import { useCallback } from "react";
import { useAuth } from "../../hooks/useAuth";

export const useHeaderComponent = () => {
  const { isAuthenticated, user } = useAuth0();
  const { login } = useAuth();

  return {
    onClickLogin: useCallback(async () => {
      await login();
    }, [login]),
    setTheme: useCallback((theme: "light" | "dark" | "system") => {
      // Implement theme change behavior
    }, []),
    onClickLogo: useCallback(() => {
      // Implement logo click behavior
    }, []),
    onClickSearch: useCallback(() => {
      // Implement search click behavior
    }, []),
    isLoggedIn: isAuthenticated,
    user,
  };
};
