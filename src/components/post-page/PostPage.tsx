import { Avatar } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import Illustration from "../../assets/new-post.png";
import MarkdownEditor from "../markdown-editor/MarkdownEditor";
import PostAuthorCard from "../post-author-card/PostAuthorCard";
import PostSection from "../post-section/PostSection";
import { useStyles } from "./PostPage.style";
import { usePostPage } from "./usePostPage";

interface PostPageProps {
  emoji?: string;
  title?: string;

  userImage?: string;
  username?: string;
  userBio?: string;
  onClickAuthor?: () => void;
  onClickFollow?: () => void;

  updatedAt?: string;
}

const PostPage = ({ onClickAuthor, onClickFollow }: PostPageProps) => {
  const classes = useStyles();
  const { t } = useTranslation();
  const {
    emoji,
    title,
    logs,
    username,
    userImage,
    updatedAt,
    bio,
    canCreateLog,
    onClickCreateLog,
  } = usePostPage();

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <div className={classes.emoji}>{emoji}</div>
        <div className={classes.info}>
          <h1 className={classes.title}>{title}</h1>
          <div className={classes.userInfo}>
            <div className={classes.date}>
              {updatedAt && new Date(updatedAt)?.toLocaleDateString()}
            </div>
            <Avatar
              className={classes.avatar}
              name={username}
              image={{ src: userImage }}
              size={24}
              onClick={() => onClickAuthor?.()}
            />
            <span
              className={classes.username}
              tabIndex={0}
              onClick={() => onClickAuthor?.()}
            >
              {username}
            </span>
          </div>
        </div>
      </div>

      <div className={classes.content}>
        <div className={classes.main}>
          {logs?.map((log, index) => (
            <div className={classes.postSection} key={index}>
              <PostSection log={log} />
            </div>
          ))}
          {canCreateLog && logs.length === 0 && (
            <div className={classes.noPosts}>
              <div className={classes.noPostsTitle}>
                {t("page.post.title.first")}
              </div>
              <img className={classes.noPostImage} src={Illustration} />
            </div>
          )}
          {canCreateLog && (
            <div className={classes.editor}>
              <MarkdownEditor
                buttonText={t("page.post.button.post")}
                onClickSubmit={onClickCreateLog}
                placeholder={t("page.post.editor.placeholder")}
              />
            </div>
          )}
        </div>
        <div className={classes.side}>
          <PostAuthorCard
            username={username}
            bio={bio || ""}
            userImage={userImage}
            onClickFollow={onClickFollow}
            onClickAuthor={onClickAuthor}
          />
        </div>
      </div>
    </div>
  );
};

export default PostPage;
