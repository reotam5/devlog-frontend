import { Button } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { useStyles } from "./PostAuthorCard.style";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { useAuth } from "../../hooks/useAuth";

interface PostAuthorCardProps {
  username?: string,
  userId?: string,
  userImage?: string,
  avatarPosition?: number | null,
  avatarPositionX?: number | null,
  avatarScale?: number | null,
  bio?: string,
  isFollowing?: boolean,

  onClickAuthor?: () => void;
  onClickFollow?: () => void,
}

const PostAuthorCard = ({
  username,
  userId,
  bio,
  userImage,
  avatarPosition,
  avatarPositionX,
  avatarScale,
  isFollowing,

  onClickFollow,
  onClickAuthor,
}: PostAuthorCardProps) => {
  const classes = useStyles();
  const { t } = useTranslation();
  const { user: currentUser } = useAuth();

  const isSelf = currentUser?.id === userId;

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <PositionedAvatar
          className={classes.avatar}
          name={username}
          src={userImage}
          positionX={avatarPositionX}
          positionY={avatarPosition}
          scale={avatarScale}
          size={56}
          onClick={() => onClickAuthor?.()}
        />
        <div className={classes.info}>
          <h3 className={classes.username} tabIndex={0} onClick={() => onClickAuthor?.()}>{username}</h3>
          <div className={classes.actions}>
            {!isSelf && (
              <Button
                className={classes.followButton}
                appearance={isFollowing ? "outline" : "secondary"}
                shape="circular"
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onClickFollow?.();
                }}
              >
                {isFollowing ? t('auth.following') : t('auth.follow')}
              </Button>
            )}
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
