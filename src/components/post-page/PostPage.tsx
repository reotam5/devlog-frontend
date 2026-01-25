import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Input, Skeleton, SkeletonItem, Spinner, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOption, type TagPickerProps } from "@fluentui/react-components";
import { Edit16Regular } from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import Illustration from "../../assets/new-post.png";
import ErrorPage from "../error-page/ErrorPage";
import MarkdownEditor from "../markdown-editor/MarkdownEditor";
import PostAuthorCard from "../post-author-card/PostAuthorCard";
import PostSection from "../post-section/PostSection";
import { useStyles } from "./PostPage.style";
import { usePostPage } from "./usePostPage";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";

const PostPage = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  const {
    emoji,
    title,
    logs,
    username,
    userImage,
    avatarPosition,
    avatarPositionX,
    avatarScale,
    updatedAt,
    bio,
    canCreateLog,
    isErrorPage,
    isLoadingPage,
    // tag,
    // tags,
    tags,
    postTags,
    isEditing,
    setIsEditing,
    editTitle,
    setEditTitle,
    editTagIds,
    setEditTagIds,
    onClickSave,
    onClickCreateLog,
    onClickUser,
    isSaving,
  } = usePostPage();

  const onOptionSelect: TagPickerProps["onOptionSelect"] = (_, data) => {
    setEditTagIds(data.selectedOptions.map((opt) => Number(opt)));
  };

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
          <div className={classes.title}>
            {isLoadingPage ? (
              <Skeleton>
                <SkeletonItem style={{ height: 42 }} shape="rectangle" />
              </Skeleton>
            ) : (
              <>
                {/* Log edit Dialog */}
                <Dialog open={isEditing} onOpenChange={(_, { open }) => setIsEditing(open)}>
                  <DialogSurface>
                    <DialogBody>
                      <DialogTitle>Edit Post</DialogTitle>
                      <DialogContent style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          placeholder="Title"
                        />
                        <TagPicker
                          onOptionSelect={onOptionSelect}
                          selectedOptions={editTagIds.map((id) => id.toString())}
                        >
                          <TagPickerControl>
                            <TagPickerGroup>
                              {editTagIds.map((id) => (
                                <Tag key={id} shape="rounded" value={id.toString()}>
                                  {tags.find((t) => t.id === id)?.name}
                                </Tag>
                              ))}
                            </TagPickerGroup>
                            <TagPickerInput placeholder="Select tags" />
                          </TagPickerControl>
                          <TagPickerList>
                            {tags.map((tag) => (
                              <TagPickerOption key={tag.id} value={tag.id.toString()}>
                                {tag.name}
                              </TagPickerOption>
                            ))}
                          </TagPickerList>
                        </TagPicker>
                      </DialogContent>
                      <DialogActions>
                        <DialogTrigger disableButtonEnhancement>
                          <Button appearance="secondary" disabled={isSaving}>Cancel</Button>
                        </DialogTrigger>
                        <Button appearance="primary" onClick={onClickSave} disabled={isSaving}>
                          {isSaving ? <Spinner size="tiny" /> : "Save"}
                        </Button>
                      </DialogActions>
                    </DialogBody>
                  </DialogSurface>
                </Dialog>

                {/* Title display */}
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {title}
                  {canCreateLog && (
                    <Button
                      icon={<Edit16Regular />}
                      appearance="subtle"
                      onClick={() => setIsEditing(true)}
                    />
                  )}
                </div>
              </>
            )}
          </div>
          {postTags.length > 0 && (
            <div style={{ marginBottom: 8, display: "flex", gap: 4 }}>
              {postTags.map((tag) => (
                <span
                  key={tag.id}
                  style={{
                    background: "#f3f2f1",
                    padding: "4px 8px",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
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
              <PositionedAvatar
                className={classes.avatar}
                name={username}
                src={userImage}
                positionX={avatarPositionX}
                positionY={avatarPosition}
                scale={avatarScale}
                size={24}
                onClick={() => onClickUser?.()}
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
                onClick={() => onClickUser?.()}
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
              avatarPosition={avatarPosition}
              avatarPositionX={avatarPositionX}
              avatarScale={avatarScale}
              onClickFollow={() => { }}
              onClickAuthor={onClickUser}
            />
          )}
        </div>
      </div>
    </div >
  );
};

export default PostPage;
