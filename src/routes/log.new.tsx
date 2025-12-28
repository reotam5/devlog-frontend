import { createFileRoute } from "@tanstack/react-router";
import PostNewPage from "../components/post-new-page/PostNewPage";

export const Route = createFileRoute("/log/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return <PostNewPage />;
}
