import { useQuery } from "@apollo/client/react";
import { useAuth0 } from "@auth0/auth0-react";
import { useCallback } from "react";
import { meQuery } from "../helpers/graphql/queries";
import type { MeQuery } from "../helpers/graphql/generated/graphql";

export const useAuth = () => {
  const { loginWithRedirect, isAuthenticated, logout } = useAuth0();
  const { data, error } = useQuery<MeQuery>(meQuery, { skip: !isAuthenticated });

  if (error) {
    console.error('meQuery error:', error);
  }

  return {
    login: useCallback(async () => {
      await loginWithRedirect({
        authorizationParams: {
          prompt: "select_account",
          connection: "google-oauth2",
        },
      });
    }, [loginWithRedirect]),
    logout: useCallback(() => {
      logout({ logoutParams: { returnTo: window.location.origin } });
    }, [logout]),
    isLoggedIn: isAuthenticated && !!data?.me,
    user: data?.me,
  };
};
