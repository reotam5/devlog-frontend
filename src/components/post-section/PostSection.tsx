import { Avatar, Button } from "@fluentui/react-components";
import { ChatEmpty20Regular, ChevronDown20Regular, ChevronUp20Regular, Heart20Regular } from "@fluentui/react-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import MarkdownEditor from "../markdown-editor/MarkdownEditor";
import MarkdownViewer from "../markdown-viewer/MarkdownViewer";
import ReplyItem, { type IReplyItem } from "../reply-item/ReplyItem";
import { useStyles } from "./PostSection.style";

export interface IPostSection {
  content: string;
  username: string;
  userImage?: string;
  createdAt: string;
  replyCount?: number;
}

interface PostSectionProps {
  section: IPostSection;
}

const PostSection = ({
  section
}: PostSectionProps) => {

  const {
    content,
    username,
    userImage,
    createdAt,
    replyCount,
  } = section;

  const classes = useStyles();
  const { t } = useTranslation();
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyInput, setShowReplyInput] = useState(false);

  const dummyReplies: IReplyItem[] = [
    {
      content: "This is a reply",
      createdAt: "2023-10-01T12:00:00Z",
      username: "reply_user_1",
      userImage: "",
    },
    {
      content: "This is another reply",
      createdAt: "2023-10-02T15:30:00Z",
      username: "reply_user_2",
    },
    {
      content: "Yet another reply",
      createdAt: "2023-10-03T09:45:00Z",
      username: "reply_user_3",
    },
    {
      content: "More replies here",
      createdAt: "2023-10-04T18:20:00Z",
      username: "reply_user_4",
    }
  ];

  return (
    <div className={classes.container}>
      <div className={classes.authorInfo}>
        <Avatar className={classes.avatar} name={username} image={{ src: userImage }} size={36} />
        <span className={classes.username}>{username}</span>
        <span className={classes.date}>{createdAt && (new Date(createdAt))?.toLocaleDateString()}</span>
      </div>
      <div className={classes.content}>
        <MarkdownViewer>
          {content}
        </MarkdownViewer>
      </div>
      <div className={classes.actions}>
        <div className={classes.actionsTop}>
          <Button appearance="transparent" icon={<Heart20Regular />} />
          <Button appearance="transparent" icon={<ChatEmpty20Regular />} onClick={() => setShowReplyInput(prev => !prev)} />
          {replyCount && replyCount > 0 && (
            <Button
              className={classes.replyToggle}
              appearance="transparent"
              icon={showReplies ? <ChevronUp20Regular /> : <ChevronDown20Regular />}
              onClick={() => setShowReplies(!showReplies)}
            >
              {
                showReplies
                  ? t('page.post.reply.toggle.off')
                  : t('page.post.reply.toggle.on', { count: replyCount })
              }
            </Button>
          )}
        </div>


        {showReplies && (
          <div className={classes.replies}>
            {dummyReplies.map((reply, index) => (
              <ReplyItem key={index} reply={reply} />
            ))}
          </div>
        )}

        {(showReplyInput || showReplies) && (
          <div className={classes.replyInput}>
            <MarkdownEditor />
          </div>
        )}
      </div>
    </div>
  )
}

export default PostSection;
