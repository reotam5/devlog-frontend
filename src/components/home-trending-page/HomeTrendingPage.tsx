import PostCategory from "../post-category/PostCategory";
import { useHomeTrendingPage } from "./useHomeTrendingPage";

const HomeTrendingPage = () => {
  const { posts, isLoading } = useHomeTrendingPage();

  return (
    <PostCategory categoryName="Trending" posts={posts} isLoading={isLoading} />
  );
};

export default HomeTrendingPage;
