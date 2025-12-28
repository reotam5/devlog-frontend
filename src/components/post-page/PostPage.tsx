import { Avatar, Skeleton, SkeletonItem } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import Illustration from "../../assets/new-post.png";
import ErrorPage from "../error-page/ErrorPage";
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
    isErrorPage,
    isLoadingPage,
    onClickCreateLog,
  } = usePostPage();

  if (isErrorPage) {
    return <ErrorPage />;
  }

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <div className={classes.emoji}>
          {isLoadingPage ? (
            <Skeleton>
              <SkeletonItem size={72} shape="square" />
            </Skeleton>
          ) : (
            emoji
          )}
        </div>
        <div className={classes.info}>
          <h1 className={classes.title}>
            {isLoadingPage ? (
              <Skeleton>
                <SkeletonItem style={{ height: 42 }} shape="rectangle" />
              </Skeleton>
            ) : (
              title
            )}
          </h1>
          <div className={classes.userInfo}>
            <div className={classes.date}>
              {isLoadingPage ? (
                <Skeleton>
                  <SkeletonItem
                    style={{ height: 16, width: 73 }}
                    shape="rectangle"
                  />
                </Skeleton>
              ) : (
                updatedAt && new Date(updatedAt)?.toLocaleDateString()
              )}
            </div>
            {isLoadingPage ? (
              <Skeleton>
                <SkeletonItem
                  style={{ height: 24, width: 24, marginLeft: 8 }}
                  shape="circle"
                />
              </Skeleton>
            ) : (
              <Avatar
                className={classes.avatar}
                name={username}
                image={{ src: userImage }}
                size={24}
                onClick={() => onClickAuthor?.()}
              />
            )}

            {isLoadingPage ? (
              <Skeleton>
                <SkeletonItem
                  style={{ height: 16, width: 100 }}
                  shape="rectangle"
                />
              </Skeleton>
            ) : (
              <span
                className={classes.username}
                tabIndex={0}
                onClick={() => onClickAuthor?.()}
              >
                {username}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={classes.content}>
        <div className={classes.main}>
          {isLoadingPage ? (
            <>
              <Skeleton>
                <SkeletonItem style={{ height: 200 }} shape="rectangle" />
              </Skeleton>
              <Skeleton>
                <SkeletonItem style={{ height: 200 }} shape="rectangle" />
              </Skeleton>
            </>
          ) : (
            <>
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
            </>
          )}
        </div>
        <div className={classes.side}>
          {isLoadingPage ? (
            <Skeleton>
              <SkeletonItem
                style={{ height: 200, width: "100%", minWidth: 300 }}
                shape="rectangle"
              />
            </Skeleton>
          ) : (
            <PostAuthorCard
              username={username}
              bio={bio || ""}
              userImage={userImage}
              onClickFollow={onClickFollow}
              onClickAuthor={onClickAuthor}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PostPage;
