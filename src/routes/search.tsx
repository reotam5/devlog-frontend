import { createFileRoute } from "@tanstack/react-router";
import PageLayout from "../components/page-layout/PageLayout";
import SearchPage from "../components/search-page/SearchPage";

export const Route = createFileRoute("/search")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <PageLayout>
            <SearchPage />
        </PageLayout>
    );
}
