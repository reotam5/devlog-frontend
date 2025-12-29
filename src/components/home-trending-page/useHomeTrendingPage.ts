import { useQuery } from "@apollo/client/react";
import { allPostsQuery } from "../../helpers/graphql/queries";

export const useHomeTrendingPage = () => {
  const { data, loading } = useQuery(allPostsQuery);
  return {
    posts: data?.posts ?? [],
    isLoading: loading,
  };
};
