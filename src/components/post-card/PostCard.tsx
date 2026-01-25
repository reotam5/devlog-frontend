import { ChatEmpty12Regular, Heart12Regular } from "@fluentui/react-icons";
import { formatRelativeTime } from "../../helpers/dayjs";
import type { Post } from "../../helpers/graphql/generated/graphql";
import { useStyles } from "./PostCard.style";
import { usePostCard } from "./usePostCard";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";

type PostCardPost = Omit<Post, "viewCount">;

interface PostCardProps {
  post: PostCardPost;
  hideAuthor?: boolean;
}

const PostCard = ({ hideAuthor = false, post }: PostCardProps) => {
  const classes = useStyles();
  const { onClickPostCard, onClickUser } = usePostCard(
    post?.id.toString(),
    post?.user?.username || ""
  );

  const firstTagIcon = post?.tags?.[0]?.icon;
  const displayIcon = firstTagIcon || post?.emoji;
  const isImageUrl = displayIcon?.startsWith("http") || displayIcon?.startsWith("/");

  return (
    <div className={classes.postCard}>
      <div className={classes.emoji} onClick={() => onClickPostCard?.()}>
        {isImageUrl ? (
          <img src={displayIcon} alt={post?.tags?.[0]?.name || "tag"} />
        ) : (
          displayIcon
        )}
      </div>

      <div className={classes.content}>
        <h3
          className={classes.title}
          onClick={() => onClickPostCard?.()}
          tabIndex={0}
        >
          {post?.title}
        </h3>
        <div className={classes.meta}>
          {!hideAuthor && (
            <PositionedAvatar
              className={classes.avatar}
              name={post?.user?.name}
              src={post?.user?.picture}
              positionX={post?.user?.avatarPositionX}
              positionY={post?.user?.avatarPosition}
              scale={post?.user?.avatarScale}
              size={24}
              onClick={() => onClickUser?.()}
            />
          )}
          <div className={classes.metatext}>
            {!hideAuthor && (
              <span
                className={classes.authorName}
                onClick={() => onClickUser?.()}
                tabIndex={0}
              >
                {post?.user?.name}
              </span>
            )}
            <span>{formatRelativeTime(post?.updatedAt)}</span>
            <span>
              <Heart12Regular /> {post?.likeCount}
            </span>
            <span>
              <ChatEmpty12Regular /> {post?.logAndCommentCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
