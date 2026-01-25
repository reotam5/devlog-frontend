import { Outlet, createRootRoute } from "@tanstack/react-router";
import * as React from "react";
import Header from "../components/header/Header";
import { useAuth } from "../hooks/useAuth";
import UsernameDialog from "../components/username-dialog/UsernameDialog";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const { user, isLoggedIn } = useAuth();

  // Show dialog if user is logged in but doesn't have a username
  const showUsernameDialog = isLoggedIn && user && !user.username;

  return (
    <React.Fragment>
      <Header />
      <Outlet />
      {user && (
        <UsernameDialog
          open={!!showUsernameDialog}
          currentUser={user}
          closable={false}
        />
      )}
    </React.Fragment>
  );
}
