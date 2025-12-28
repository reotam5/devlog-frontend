import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/log")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
