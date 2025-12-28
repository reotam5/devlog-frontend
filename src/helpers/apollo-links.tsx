import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ApolloProvider } from "@apollo/client/react";
import { useAuth0, type AuthorizationParams } from "@auth0/auth0-react";
import { type FC, type PropsWithChildren } from "react";

const authorizationParams: AuthorizationParams = {
  audience: import.meta.env.VITE_AUTH0_AUDIENCE,
};

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_BACKEND_URL,
});

export const ApolloClientProvider: FC<PropsWithChildren> = ({ children }) => {
  const { getAccessTokenSilently, getAccessTokenWithPopup } = useAuth0();
  const authLink = new SetContextLink(async ({ headers }) => {
    let accessToken = null;
    try {
      accessToken = await getAccessTokenSilently({ authorizationParams });
    } catch {
      accessToken = await getAccessTokenWithPopup({ authorizationParams });
    }

    return {
      headers: {
        ...headers,
        ...(accessToken && {
          authorization: `Bearer ${accessToken}`,
        }),
      },
    };
  });
  const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};
