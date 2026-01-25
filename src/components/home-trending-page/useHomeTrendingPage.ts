import { useQuery } from "@apollo/client/react";
import { SortBy } from "../../helpers/graphql/generated/graphql";
import { popularTagsQuery, searchPostsQuery } from "../../helpers/graphql/queries";

export const useHomeTrendingPage = () => {
  // Fetch overall trending posts
  const { data, loading } = useQuery(searchPostsQuery, {
    variables: {
      searchPostsInput: {
        sortBy: SortBy.Trending,
        limit: 6,
        offset: 0,
      },
    },
  });

  // Fetch popular tags from backend
  const { data: popularTagsData } = useQuery(popularTagsQuery, {
    variables: {
      limit: 3,
    },
  });

  const popularTags = popularTagsData?.popularTags ?? [];

  // Fetch trending posts for top 3 categories (fixed number of hooks)
  const category1Query = useQuery(searchPostsQuery, {
    variables: {
      searchPostsInput: {
        sortBy: SortBy.Trending,
        tagIds: popularTags[0] ? [popularTags[0].id] : [],
        limit: 6,
        offset: 0,
      },
    },
    skip: !popularTags[0],
  });

  const category2Query = useQuery(searchPostsQuery, {
    variables: {
      searchPostsInput: {
        sortBy: SortBy.Trending,
        tagIds: popularTags[1] ? [popularTags[1].id] : [],
        limit: 6,
        offset: 0,
      },
    },
    skip: !popularTags[1],
  });

  const category3Query = useQuery(searchPostsQuery, {
    variables: {
      searchPostsInput: {
        sortBy: SortBy.Trending,
        tagIds: popularTags[2] ? [popularTags[2].id] : [],
        limit: 6,
        offset: 0,
      },
    },
    skip: !popularTags[2],
  });

  const popularCategories = [
    popularTags[0] && {
      tag: popularTags[0],
      posts: category1Query.data?.searchPosts?.posts ?? [],
      isLoading: category1Query.loading,
    },
    popularTags[1] && {
      tag: popularTags[1],
      posts: category2Query.data?.searchPosts?.posts ?? [],
      isLoading: category2Query.loading,
    },
    popularTags[2] && {
      tag: popularTags[2],
      posts: category3Query.data?.searchPosts?.posts ?? [],
      isLoading: category3Query.loading,
    },
  ].filter(Boolean);

  return {
    posts: data?.searchPosts?.posts ?? [],
    isLoading: loading,
    popularCategories,
  };
};
