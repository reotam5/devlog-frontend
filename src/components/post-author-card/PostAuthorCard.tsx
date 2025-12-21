import { Avatar, Button } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { useStyles } from "./PostAuthorCard.style";

interface PostAuthorCardProps {
  username?: string,
  userImage?: string,
  bio?: string,

  onClickAuthor?: () => void;
  onClickFollow?: () => void,
}

const PostAuthorCard = ({
  username,
  bio,
  userImage,

  onClickFollow,
  onClickAuthor,
}: PostAuthorCardProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <Avatar className={classes.avatar} name={username} image={{ src: userImage }} size={56} onClick={() => onClickAuthor?.()} />
        <div className={classes.info}>
          <h3 className={classes.username} tabIndex={0} onClick={() => onClickAuthor?.()}>{username}</h3>
          <div className={classes.actions}>
            <Button className={classes.followButton} appearance="secondary" shape="circular" size="small" onClick={() => onClickFollow?.()}>{t('auth.follow')}</Button>
          </div>
        </div>
      </div>
      <div className={classes.bioContainer}>
        <p className={classes.bio}>{bio}</p>
      </div>
    </div>
  )
}

export default PostAuthorCard;
