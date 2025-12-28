import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "../components/page-layout/PageLayout";
import PostPage from "../components/post-page/PostPage";

export const Route = createFileRoute("/log/$log_id")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageLayout>
      <PostPage />
    </PageLayout>
  );
}
