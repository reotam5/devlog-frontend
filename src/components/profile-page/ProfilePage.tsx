import { Avatar, Button, Tab, TabList } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import PostCardSkeleton from "../post-card-skeleton/PostCardSkeleton";
import PostCard from "../post-card/PostCard";
import { useStyles } from "./ProfilePage.style";
import { useProfilePage } from "./useProfilePage";

const ProfilePage = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  const { bio, name, picture, posts, isLoadingPosts } = useProfilePage();

  return (
    <div className={classes.container}>
      <div className={classes.separator} />
      <div className={classes.header}>
        <div className={classes.profileInfo}>
          <Avatar
            className={classes.avatar}
            name={name}
            size={120}
            image={{ src: picture }}
          />
          <div className={classes.info}>
            <div className={classes.userDetails}>
              <h1 className={classes.username}>{name}</h1>
              <p className={classes.bio}>{bio}</p>
            </div>
            <Button
              className={classes.followButton}
              appearance="secondary"
              size="large"
              shape="circular"
            >
              {t("auth.follow")}
            </Button>
          </div>
        </div>
        <TabList selectedValue="posts">
          <Tab value="posts">{t("page.profile.tab.posts")}</Tab>
        </TabList>
      </div>
      <div className={classes.postsContainer}>
        {isLoadingPosts
          ? Array.from({ length: 6 }).map((_, index) => (
              <PostCardSkeleton key={index} />
            ))
          : posts.map((post, index) => (
              <PostCard key={index} hideAuthor post={post} />
            ))}
      </div>
    </div>
  );
};

export default ProfilePage;
