import { useQuery } from "@apollo/client/react";
import { useAuth0 } from "@auth0/auth0-react";
import { useCallback } from "react";
import { meQuery } from "../helpers/graphql/queries";

export const useAuth = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const { data } = useQuery(meQuery, { skip: !isAuthenticated });

  return {
    login: useCallback(async () => {
      await loginWithRedirect({
        authorizationParams: {
          prompt: "select_account",
          connection: "google-oauth2",
        },
      });
    }, [loginWithRedirect]),
    isLoggedIn: isAuthenticated && !!data?.me,
    user: data?.me,
  };
};
