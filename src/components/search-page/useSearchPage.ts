import { useQuery } from "@apollo/client/react";
import { useState, useEffect, useCallback } from "react";
import { SortBy } from "../../helpers/graphql/generated/graphql";
import { searchPostsQuery, tagsQuery } from "../../helpers/graphql/queries";

const INITIAL_LIMIT = 8;

export const useSearchPage = (initialSort?: SortBy, initialTagIds?: number[]) => {
    const [searchText, setSearchText] = useState("");
    const [selectedTagIds, setSelectedTagIds] = useState<number[]>(initialTagIds || []);
    const [debouncedSearchText, setDebouncedSearchText] = useState("");
    const [sortBy, setSortBy] = useState<SortBy>(initialSort || SortBy.Newest);

    // Debounce search text to avoid excessive API calls
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchText(searchText);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchText]);

    // Auto-switch to RELEVANCE when user types search text
    useEffect(() => {
        if (debouncedSearchText && sortBy === SortBy.Newest) {
            setSortBy(SortBy.Relevance);
        }
    }, [debouncedSearchText, sortBy]);

    const { data: tagsData } = useQuery(tagsQuery);
    const { data, loading, fetchMore } = useQuery(searchPostsQuery, {
        variables: {
            searchPostsInput: {
                searchText: debouncedSearchText || undefined,
                tagIds: selectedTagIds.length > 0 ? selectedTagIds : undefined,
                sortBy: sortBy,
                limit: INITIAL_LIMIT,
                offset: 0,
            },
        },
        notifyOnNetworkStatusChange: true,
    });

    const posts = data?.searchPosts?.posts ?? [];
    const totalCount = data?.searchPosts?.totalCount ?? 0;
    const hasMore = posts.length < totalCount;

    const loadMore = useCallback(async () => {
        if (!hasMore || loading) return;

        await fetchMore({
            variables: {
                searchPostsInput: {
                    searchText: debouncedSearchText || undefined,
                    tagIds: selectedTagIds.length > 0 ? selectedTagIds : undefined,
                    sortBy: sortBy,
                    limit: INITIAL_LIMIT,
                    offset: posts.length,
                },
            },
            updateQuery: (previousResult, { fetchMoreResult }) => {
                if (!fetchMoreResult) return previousResult;

                return {
                    searchPosts: {
                        __typename: 'PaginatedPosts',
                        posts: [
                            ...(previousResult.searchPosts?.posts || []),
                            ...(fetchMoreResult.searchPosts?.posts || []),
                        ],
                        totalCount: fetchMoreResult.searchPosts?.totalCount || 0,
                    },
                };
            },
        });
    }, [hasMore, loading, fetchMore, debouncedSearchText, selectedTagIds, sortBy, posts.length]);

    const handleSearchTextChange = (text: string) => {
        setSearchText(text);
    };

    const handleTagsChange = (tagIds: number[]) => {
        setSelectedTagIds(tagIds);
    };

    const handleSortChange = (newSortBy: SortBy) => {
        setSortBy(newSortBy);
    };

    return {
        searchText,
        selectedTagIds,
        sortBy,
        posts,
        totalCount,
        tags: tagsData?.tags ?? [],
        isLoading: loading,
        hasMore,
        loadMore,
        onSearchTextChange: handleSearchTextChange,
        onTagsChange: handleTagsChange,
        onSortChange: handleSortChange,
    };
};
