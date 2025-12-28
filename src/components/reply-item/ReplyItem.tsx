import { Avatar } from "@fluentui/react-components";
import type { Comment } from "../../helpers/graphql/generated/graphql";
import MarkdownViewer from "../markdown-viewer/MarkdownViewer";
import { useStyles } from "./ReplyItem.style";

interface ReplyItemProps {
  reply: Comment;
}

const ReplyItem = ({ reply }: ReplyItemProps) => {
  const { user, content, createdAt } = reply;
  const username = user?.name || "Unknown User";
  const userImage = user?.picture || "";
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <div className={classes.avatarContainer}>
        <Avatar
          className={classes.avatar}
          name={username}
          image={{ src: userImage }}
          size={32}
        />
        <div className={classes.verticalLine} />
      </div>
      <div className={classes.contentContainer}>
        <div className={classes.header}>
          <h4 className={classes.usename}>{username}</h4>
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
