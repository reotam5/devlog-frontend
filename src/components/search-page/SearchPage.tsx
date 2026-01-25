import { Combobox, Dropdown, Input, Option, Spinner, Tag } from "@fluentui/react-components";
import { Search20Regular } from "@fluentui/react-icons";
import { useSearch } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import type { Post, SortBy } from "../../helpers/graphql/generated/graphql";
import PostCard from "../post-card/PostCard";
import PostCardSkeleton from "../post-card-skeleton/PostCardSkeleton";
import { useStyles } from "./SearchPage.style";
import { useSearchPage } from "./useSearchPage";

const SearchPage = () => {
    const classes = useStyles();
    const searchParams = useSearch({ from: "/home/search" }) as { sort?: string; tagId?: string };
    const initialSort = (searchParams.sort as SortBy) || undefined;
    const initialTagId = searchParams.tagId ? parseInt(searchParams.tagId) : undefined;

    const {
        searchText,
        selectedTagIds,
        sortBy,
        posts,
        tags,
        isLoading,
        hasMore,
        loadMore,
        totalCount,
        onSearchTextChange,
        onTagsChange,
        onSortChange,
    } = useSearchPage(initialSort, initialTagId ? [initialTagId] : undefined);

    const sentinelRef = useRef<HTMLDivElement>(null);

    // Intersection Observer for infinite scroll
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    loadMore();
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(sentinel);

        return () => {
            observer.disconnect();
        };
    }, [hasMore, isLoading, loadMore]);

    const selectedOptions = tags
        .filter((tag) => selectedTagIds.includes(tag.id))
        .map((tag) => tag.name);

    const handleCategoryChange = (_event: any, data: any) => {
        const selectedNames = data.selectedOptions;
        const selectedIds = tags
            .filter((tag) => selectedNames.includes(tag.name))
            .map((tag) => tag.id);
        onTagsChange(selectedIds);
    };

    const handleSortChange = (_event: any, data: any) => {
        onSortChange(data.optionValue as SortBy);
    };

    const getSortLabel = (sort: SortBy) => {
        switch (sort) {
            case "RELEVANCE":
                return "Relevance";
            case "NEWEST":
                return "Newest";
            case "TRENDING":
                return "Trending";
            default:
                return "Newest";
        }
    };

    return (
        <div className={classes.container}>
            <div className={classes.searchControls}>
                <Input
                    className={classes.searchInput}
                    contentBefore={<Search20Regular />}
                    placeholder="Search posts by title or content..."
                    value={searchText}
                    onChange={(e) => onSearchTextChange(e.target.value)}
                    size="large"
                />

                <div className={classes.filtersRow}>
                    <Combobox
                        multiselect={true}
                        placeholder="Filter by categories..."
                        selectedOptions={selectedOptions}
                        onOptionSelect={handleCategoryChange}
                        className={classes.combobox}
                        size="medium"
                    >
                        {tags.map((tag) => {
                            const isImageUrl = tag.icon?.startsWith("http") || tag.icon?.startsWith("/");
                            return (
                                <Option key={tag.id} value={tag.name} text={tag.name}>
                                    <div className={classes.tagIconContainer}>
                                        {tag.icon && (
                                            isImageUrl ? (
                                                <img src={tag.icon} className={classes.tagIcon} alt={tag.name} />
                                            ) : (
                                                tag.icon
                                            )
                                        )}
                                    </div>
                                    {tag.name}
                                </Option>
                            );
                        })}
                    </Combobox>

                    <Dropdown
                        value={getSortLabel(sortBy)}
                        selectedOptions={[sortBy]}
                        onOptionSelect={handleSortChange}
                        className={classes.sortDropdown}
                        size="medium"
                    >
                        <Option value="RELEVANCE">Relevance</Option>
                        <Option value="NEWEST">Newest</Option>
                        <Option value="TRENDING">Trending</Option>
                    </Dropdown>
                </div>

                {/* Selected category tags */}
                {selectedTagIds.length > 0 && (
                    <div className={classes.selectedTagsContainer}>
                        {tags
                            .filter((tag) => selectedTagIds.includes(tag.id))
                            .map((tag) => {
                                const isImageUrl = tag.icon?.startsWith("http") || tag.icon?.startsWith("/");
                                return (
                                    <Tag
                                        key={tag.id}
                                        size="small"
                                        dismissible
                                        dismissIcon={{
                                            "aria-label": "remove",
                                            onClick: () => {
                                                onTagsChange(selectedTagIds.filter((id) => id !== tag.id));
                                            },
                                        }}
                                        media={tag.icon ? (
                                            isImageUrl ? (
                                                <img src={tag.icon} className={classes.selectedTagIcon} alt={tag.name} />
                                            ) : (
                                                tag.icon
                                            )
                                        ) : undefined}
                                    >
                                        {tag.name}
                                    </Tag>
                                );
                            })}
                    </div>
                )}
            </div>

            <div className={classes.resultsContainer}>
                {isLoading && posts.length === 0 ? (
                    <>
                        {Array.from({ length: 8 }).map((_, index) => (
                            <PostCardSkeleton key={index} />
                        ))}
                    </>
                ) : posts.length > 0 ? (
                    <>
                        {posts.filter((p) => p != null).map((post) => (
                            <PostCard key={post.id} post={post as Post} />
                        ))}

                        {/* Infinite scroll sentinel */}
                        <div ref={sentinelRef} className={classes.scrollSentinel} />

                        {/* Loading more indicator */}
                        {isLoading && hasMore && (
                            <div className={classes.loadingMore}>
                                <Spinner size="small" label="Loading more posts..." />
                            </div>
                        )}

                        {/* End of results */}
                        {!hasMore && (
                            <div className={classes.endOfResults}>
                                You've reached the end
                            </div>
                        )}
                    </>
                ) : (
                    <div className={classes.emptyState}>
                        <div className={classes.emptyStateIcon}>🔍</div>
                        <div className={classes.emptyStateTitle}>No posts found</div>
                        <div className={classes.emptyStateDescription}>
                            Try adjusting your search terms or filters
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
