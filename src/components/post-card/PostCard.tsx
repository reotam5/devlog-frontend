import { Avatar } from "@fluentui/react-components";
import { ChatEmpty12Regular, Heart12Regular } from "@fluentui/react-icons";
import { formatRelativeTime } from "../../helpers/dayjs";
import { useStyles } from "./PostCard.style";

interface PostCardProps {
  id?: string;
  emoji?: string;
  title?: string;
  userId?: string;
  username?: string;
  userImage?: string;
  date?: Date;
  likes?: number;
  comments?: number;

  hideAuthor?: boolean;

  onClickCard?: () => void;
  onClickAuthor?: () => void;
}

const PostCard = ({
  emoji = '📝',
  title = 'Untitled Post',
  username = 'Anonymous',
  userImage,
  date = new Date(),
  likes = 0,
  comments = 0,
  hideAuthor = false,
  onClickCard,
  onClickAuthor
}: PostCardProps) => {
  const classes = useStyles();

  return (
    <div className={classes.postCard}>
      <div className={classes.emoji} onClick={() => onClickCard?.()}>
        {emoji}
      </div>

      <div className={classes.content}>
        <h3 className={classes.title} onClick={() => onClickCard?.()} tabIndex={0}>{title}</h3>
        <div className={classes.meta}>
          {!hideAuthor && (
            <Avatar className={classes.avatar} name={username} image={{ src: userImage }} size={24} onClick={() => onClickAuthor?.()} />
          )}
          <div className={classes.metatext}>
            {!hideAuthor && (
              <span className={classes.authorName} onClick={() => onClickAuthor?.()} tabIndex={0}>{username}</span>
            )}
            <span>{formatRelativeTime(date)}</span>
            <span><Heart12Regular /> {likes}</span>
            <span><ChatEmpty12Regular /> {comments}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostCard;