import { Avatar, Button } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { useStyles } from "./PostPage.style";

interface PostPageProps {
  emoji?: string;
  title?: string;
  userId?: string;
  userImage?: string;
  username?: string;
  updatedAt?: string;

  sections?: PostSection[];
}

interface PostSection {
  content: string;
  userId: string;
  username: string;
  userImage?: string;
  createdAt: string;

  replies: PostSection[];
}

const PostPage = ({
  emoji,
  title,
  username,
  userImage,
  userId,
  updatedAt,
}: PostPageProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <div className={classes.emoji}>{emoji}</div>
        <div className={classes.info}>
          <h1 className={classes.title}>{title}</h1>
          <div className={classes.userInfo}>
            <div className={classes.date}>{updatedAt && (new Date(updatedAt))?.toLocaleDateString()}</div>
            <Avatar className={classes.avatar} name={username} image={{ src: userImage }} size={24} />
            <span className={classes.username}>{username}</span>
            <Button className={classes.followButton} appearance="secondary" shape="circular">{t('auth.follow')}</Button>
          </div>
        </div>
      </div>

      <div className={classes.content}>
        <div className={classes.main}>
          hello
        </div>
        <div className={classes.side}>
          hello
        </div>
      </div>
    </div>
  )
}

export default PostPage;
