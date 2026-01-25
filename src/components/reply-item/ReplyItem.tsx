import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import type { Comment } from "../../helpers/graphql/generated/graphql";
import MarkdownViewer from "../markdown-viewer/MarkdownViewer";
import { useStyles } from "./ReplyItem.style";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";

interface ReplyItemProps {
  reply: Comment;
}

const ReplyItem = ({ reply }: ReplyItemProps) => {
  const { user, content, createdAt } = reply;
  const username = user?.name || "Unknown User";
  const userImage = user?.picture || "";
  const classes = useStyles();
  const navigate = useNavigate();

  const onClickUser = useCallback(() => {
    if (user?.username) {
      navigate({ to: `/users/${user.username}/posts` });
    }
  }, [navigate, user?.username]);

  return (
    <div className={classes.container}>
      <div className={classes.avatarContainer}>
        <PositionedAvatar
          className={classes.avatar}
          name={username}
          src={userImage}
          positionX={user?.avatarPositionX}
          positionY={user?.avatarPosition}
          scale={user?.avatarScale}
          size={32}
          onClick={onClickUser}
        />
        <div className={classes.verticalLine} />
      </div>
      <div className={classes.contentContainer}>
        <div className={classes.header}>
          <h4 className={classes.usename} onClick={onClickUser} style={{ cursor: 'pointer' }}>{username}</h4>
          <span className={classes.date}>
            {createdAt && new Date(createdAt)?.toLocaleDateString()}
          </span>
        </div>
        <MarkdownViewer>{content}</MarkdownViewer>
      </div>
    </div>
  );
};

export default ReplyItem;
