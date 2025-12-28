import { useAuth0 } from "@auth0/auth0-react";
import { useCallback } from "react";

export const useAuth = () => {
  const { loginWithRedirect, isAuthenticated, user } = useAuth0();

  return {
    login: useCallback(async () => {
      await loginWithRedirect({
        authorizationParams: {
          prompt: "select_account",
          connection: "google-oauth2",
        },
      });
    }, [loginWithRedirect]),
    isLoggedIn: isAuthenticated,
    user,
  };
};
