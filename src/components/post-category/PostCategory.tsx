import { Button } from "@fluentui/react-components";
import { ArrowRight20Regular } from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import PostCard from "../post-card/PostCard";
import { useStyles } from "./PostCategory.style";

interface PostCategoryProps {
  categoryName?: string;

  posts: React.ComponentProps<typeof PostCard>[];
  onClickSeeMore?: () => void;
  onClickPost?: (postId: string) => void;
  onClickAuthor?: (userId: string) => void;
}


const PostCategory = ({
  categoryName = "Category",
  posts = [],
  onClickPost,
  onClickAuthor
}: PostCategoryProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <div className={classes.container}>
      <h2 className={classes.categoryTitle}>{categoryName}</h2>
      <div className={classes.postsList}>
        {posts.map((postProps, index) => (
          <PostCard key={index} {...postProps} onClickCard={() => postProps.id && onClickPost?.(postProps.id)} onClickAuthor={() => postProps.userId && onClickAuthor?.(postProps.userId)} />
        ))}
      </div>

      <div className={classes.buttonContainer}>
        <Button appearance="transparent" icon={<ArrowRight20Regular />} iconPosition="after" onClick={() => { }}>{t('page.home.button.seeMore')}</Button>
      </div>
    </div>
  )
}

export default PostCategory;