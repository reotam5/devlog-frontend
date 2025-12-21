import { Avatar } from "@fluentui/react-components";
import PostAuthorCard from "../post-author-card/PostAuthorCard";
import PostSection, { type IPostSection } from "../post-section/PostSection";
import { useStyles } from "./PostPage.style";

interface PostPageProps {
  emoji?: string;
  title?: string;

  userImage?: string;
  username?: string;
  userBio?: string;
  onClickAuthor?: () => void;
  onClickFollow?: () => void;

  updatedAt?: string;

  sections?: IPostSection[];
}

const PostPage = ({
  emoji,
  title,
  username,
  userImage,
  userBio,
  updatedAt,
  sections,

  onClickAuthor,
  onClickFollow,
}: PostPageProps) => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <div className={classes.emoji}>{emoji}</div>
        <div className={classes.info}>
          <h1 className={classes.title}>{title}</h1>
          <div className={classes.userInfo}>
            <div className={classes.date}>{updatedAt && (new Date(updatedAt))?.toLocaleDateString()}</div>
            <Avatar className={classes.avatar} name={username} image={{ src: userImage }} size={24} onClick={() => onClickAuthor?.()} />
            <span className={classes.username} tabIndex={0} onClick={() => onClickAuthor?.()}>{username}</span>
          </div>
        </div>
      </div>

      <div className={classes.content}>
        <div className={classes.main}>
          {sections?.map((section, index) => (
            <PostSection
              key={index}
              section={section}
            />
          ))}
        </div>
        <div className={classes.side}>
          <PostAuthorCard
            username={username}
            bio={userBio}
            userImage={userImage}
            onClickFollow={onClickFollow}
            onClickAuthor={onClickAuthor}
          />
        </div>
      </div>
    </div>
  )
}

export default PostPage;
