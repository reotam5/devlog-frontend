import { createFileRoute } from "@tanstack/react-router";
import HomeFollowingPage from "../components/home-following-page/HomeFollowingPage";

export const Route = createFileRoute("/home/following")({
    component: RouteComponent,
});

function RouteComponent() {
    return <HomeFollowingPage />;
}
