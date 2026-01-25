import { Button } from "@fluentui/react-components";
import { ArrowRight20Regular } from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import type { Post } from "../../helpers/graphql/generated/graphql";
import PostCardSkeleton from "../post-card-skeleton/PostCardSkeleton";
import PostCard from "../post-card/PostCard";
import { useStyles } from "./PostCategory.style";

interface PostCategoryProps {
  categoryName?: string;

  posts: Post[];
  isLoading?: boolean;
  onClickSeeMore?: () => void;
}

const PostCategory = ({
  categoryName = "Category",
  posts = [],
  isLoading,
  onClickSeeMore,
}: PostCategoryProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <div className={classes.container}>
      <h2 className={classes.categoryTitle}>{categoryName}</h2>
      <div className={classes.postsList}>
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
            <PostCardSkeleton key={index} />
          ))
          : posts.map((postProps, index) => (
            <PostCard key={index} post={postProps} />
          ))}
      </div>

      <div className={classes.buttonContainer}>
        <Button
          appearance="transparent"
          icon={<ArrowRight20Regular />}
          iconPosition="after"
          onClick={onClickSeeMore}
        >
          {t("page.home.button.seeMore")}
        </Button>
      </div>
    </div>
  );
};

export default PostCategory;
