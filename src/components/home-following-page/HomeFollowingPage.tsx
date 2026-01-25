import { Spinner } from "@fluentui/react-components";
import { useEffect, useRef } from "react";
import PostCard from "../post-card/PostCard";
import { useStyles } from "./HomeFollowingPage.style";
import { useHomeFollowingPage } from "./useHomeFollowingPage";
import { useTranslation } from "react-i18next";
import PostCardSkeleton from "../post-card-skeleton/PostCardSkeleton";

const HomeFollowingPage = () => {
    const classes = useStyles();
    const { t } = useTranslation();
    const { posts, isLoading, hasMore, loadMore } = useHomeFollowingPage();
    const observerTarget = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore) {
                    loadMore();
                }
            },
            { threshold: 1.0 }
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [hasMore, loadMore]);

    if (isLoading && posts.length === 0) {
        return (
            <div className={classes.container}>
                {Array.from({ length: 8 }).map((_, index) => (
                    <PostCardSkeleton key={index} />
                ))}
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className={classes.container}>
                <div className={classes.emptyState}>
                    {t("page.home.following.empty")}
                </div>
            </div>
        );
    }

    return (
        <div className={classes.container}>
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
            <div ref={observerTarget} className={classes.loadingMore}>
                {isLoading && <Spinner size="small" />}
            </div>
        </div>
    );
};

export default HomeFollowingPage;
