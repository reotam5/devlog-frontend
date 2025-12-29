import { createFileRoute } from "@tanstack/react-router";
import HomeTrendingPage from "../components/home-trending-page/HomeTrendingPage";

export const Route = createFileRoute("/home/trending")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HomeTrendingPage />;
}
