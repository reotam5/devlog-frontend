import { Avatar } from "@fluentui/react-components";
import { ChatEmpty12Regular, Heart12Regular } from "@fluentui/react-icons";
import { formatRelativeTime } from "../../helpers/dayjs";
import type { Post } from "../../helpers/graphql/generated/graphql";
import { useStyles } from "./PostCard.style";
import { usePostCard } from "./usePostCard";

interface PostCardProps {
  post: Post;
  hideAuthor?: boolean;
}

const PostCard = ({ hideAuthor = false, post }: PostCardProps) => {
  const classes = useStyles();
  const { onClickPostCard, onClickUser } = usePostCard();

  return (
    <div className={classes.postCard}>
      <div
        className={classes.emoji}
        onClick={() => onClickPostCard?.(post.id.toString())}
      >
        {post?.emoji}
      </div>

      <div className={classes.content}>
        <h3
          className={classes.title}
          onClick={() => onClickPostCard?.(post.id.toString())}
          tabIndex={0}
        >
          {post?.title}
        </h3>
        <div className={classes.meta}>
          {!hideAuthor && (
            <Avatar
              className={classes.avatar}
              name={post?.user?.name}
              image={{ src: post?.user?.picture }}
              size={24}
              onClick={() => onClickUser?.(post.user?.id || "")}
            />
          )}
          <div className={classes.metatext}>
            {!hideAuthor && (
              <span
                className={classes.authorName}
                onClick={() => onClickUser?.(post.user?.id || "")}
                tabIndex={0}
              >
                {post?.user?.name}
              </span>
            )}
            <span>{formatRelativeTime(post?.updatedAt)}</span>
            <span>
              <Heart12Regular /> {0}
            </span>
            <span>
              <ChatEmpty12Regular /> {0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
