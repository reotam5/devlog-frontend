import { Button } from "@fluentui/react-components";
import {
  ChatEmpty20Regular,
  ChevronDown20Regular,
  ChevronUp20Regular,
  Heart20Color,
  Heart20Regular,
} from "@fluentui/react-icons";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import type { Log } from "../../helpers/graphql/generated/graphql";
import MarkdownEditor from "../markdown-editor/MarkdownEditor";
import MarkdownViewer from "../markdown-viewer/MarkdownViewer";
import ReplyItem from "../reply-item/ReplyItem";
import { useStyles } from "./PostSection.style";
import { usePostSection } from "./usePostSection";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";

interface PostSectionProps {
  log: Log;
}

const PostSection = ({ log }: PostSectionProps) => {
  const { content, updatedAt, user, commentCount } = log;
  const username = user?.name || "Unknown User";
  const userImage = user?.picture || "";

  const classes = useStyles();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    setShowReplies,
    setShowReplyInput,
    showReplies,
    showReplyInput,
    comments,
    totalCommentCount,
    onClickReply,
    onClickLike,
    liked,
  } = usePostSection(log.id.toString(), log.isLikedByCurrentUser);

  const onClickUser = useCallback(() => {
    if (user?.username) {
      navigate({ to: `/users/${user.username}/posts` });
    }
  }, [navigate, user?.username]);

  return (
    <div className={classes.container}>
      <div className={classes.authorInfo}>
        <PositionedAvatar
          className={classes.avatar}
          name={username}
          src={userImage}
          positionX={user?.avatarPositionX}
          positionY={user?.avatarPosition}
          scale={user?.avatarScale}
          size={36}
          onClick={onClickUser}
        />
        <span className={classes.username} onClick={onClickUser} style={{ cursor: 'pointer' }}>{username}</span>
        <span className={classes.date}>
          {updatedAt && new Date(updatedAt)?.toLocaleDateString()}
        </span>
      </div>
      <div className={classes.content}>
        <MarkdownViewer>{content}</MarkdownViewer>
      </div>
      <div className={classes.actions}>
        <div className={classes.actionsTop}>
          <Button
            appearance="transparent"
            icon={liked ? <Heart20Color /> : <Heart20Regular />}
            onClick={onClickLike}
          />
          <Button
            appearance="transparent"
            icon={<ChatEmpty20Regular />}
            onClick={() => setShowReplyInput((prev) => !prev)}
          />
          {(commentCount > 0 || totalCommentCount > 0) && (
            <Button
              className={classes.replyToggle}
              appearance="transparent"
              icon={
                showReplies ? <ChevronUp20Regular /> : <ChevronDown20Regular />
              }
              onClick={() => setShowReplies(!showReplies)}
            >
              {showReplies
                ? t("page.post.reply.toggle.off")
                : t("page.post.reply.toggle.on", { count: commentCount })}
            </Button>
          )}
        </div>

        {showReplies && (
          <div className={classes.replies}>
            {comments.map((reply, index) => (
              <ReplyItem key={index} reply={reply} />
            ))}
          </div>
        )}

        {(showReplyInput || showReplies) && (
          <div className={classes.replyInput}>
            <MarkdownEditor
              buttonText={t("page.post.button.reply")}
              placeholder={t("page.post.reply.placeholder")}
              onClickSubmit={onClickReply}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PostSection;
