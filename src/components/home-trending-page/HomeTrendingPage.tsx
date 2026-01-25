import { useNavigate } from "@tanstack/react-router";
import PostCategory from "../post-category/PostCategory";
import { useHomeTrendingPage } from "./useHomeTrendingPage";

const HomeTrendingPage = () => {
  const { posts, isLoading, popularCategories } = useHomeTrendingPage();
  const navigate = useNavigate();

  const handleSeeMore = () => {
    navigate({ to: "/home/search", search: { sort: "TRENDING" } });
  };

  const handleCategorySeeMore = (tagId: number) => {
    navigate({ to: "/home/search", search: { sort: "TRENDING", tagId: tagId.toString() } });
  };

  return (
    <>
      <PostCategory
        categoryName="Trending"
        posts={posts}
        isLoading={isLoading}
        onClickSeeMore={handleSeeMore}
      />

      {isLoading ? (
        // Show 3 skeleton category sections while loading
        <>
          <PostCategory categoryName="Loading..." posts={[]} isLoading={true} />
          <PostCategory categoryName="Loading..." posts={[]} isLoading={true} />
          <PostCategory categoryName="Loading..." posts={[]} isLoading={true} />
        </>
      ) : (
        popularCategories.map((category) => (
          <PostCategory
            key={category.tag.id}
            categoryName={category.tag.name}
            posts={category.posts}
            isLoading={category.isLoading}
            onClickSeeMore={() => handleCategorySeeMore(category.tag.id)}
          />
        ))
      )}
    </>
  );
};

export default HomeTrendingPage;
