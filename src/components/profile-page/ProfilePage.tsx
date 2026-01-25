import { Button, Tab, TabList } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import BannerImage from "../banner-image/BannerImage";
import EditProfileDialog from "../edit-profile-dialog/EditProfileDialog";
import PostCardSkeleton from "../post-card-skeleton/PostCardSkeleton";
import PostCard from "../post-card/PostCard";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { useStyles } from "./ProfilePage.style";
import { useProfilePage } from "./useProfilePage";

const ProfilePage = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  const { bio, name, picture, posts, isLoadingPosts, isMe, onClickFollow, userId, username, banner, bannerPosition, bannerPositionX, bannerScale, avatarPosition, avatarPositionX, avatarScale } =
    useProfilePage();

  return (
    <div className={classes.container}>
      {/* Banner - always visible with solid background if no image */}
      <div className={classes.bannerContainer}>
        {banner && (
          <BannerImage
            src={banner}
            alt="Profile banner"
            positionX={bannerPositionX ?? 50}
            positionY={bannerPosition ?? 50}
            scale={bannerScale ?? 1}
          />
        )}
      </div>

      <div className={classes.separator} />
      <div className={classes.profileContainer}>
        <div className={classes.header}>
          {/* Avatar - positioned to overlap banner */}
          <div className={classes.avatarContainer}>
            <PositionedAvatar
              className={classes.avatar}
              name={name}
              src={picture}
              positionX={avatarPositionX}
              positionY={avatarPosition}
              scale={avatarScale}
            />
          </div>
          <div className={classes.profileInfo}>
            <div className={classes.info}>
              <div className={classes.userDetails}>
                <h1 className={classes.username}>{name}</h1>
                <p className={classes.bio}>{bio}</p>
              </div>
              {isMe ? (
                <EditProfileDialog
                  currentUser={{
                    id: userId || "",
                    name: name || "",
                    username: username,
                    bio: bio,
                    picture: picture || "",
                    banner: banner,
                    bannerPosition: bannerPosition,
                    bannerPositionX: bannerPositionX,
                    bannerScale: bannerScale,
                    avatarPosition: avatarPosition,
                    avatarPositionX: avatarPositionX,
                    avatarScale: avatarScale,
                  }}
                >
                  <Button
                    className={classes.followButton}
                    appearance="secondary"
                    size="large"
                    shape="circular"
                  >
                    {t("auth.editProfile")}
                  </Button>
                </EditProfileDialog>
              ) : (
                <Button
                  className={classes.followButton}
                  appearance="secondary"
                  size="large"
                  shape="circular"
                  onClick={onClickFollow}
                >
                  {t("auth.follow")}
                </Button>
              )}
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
    </div>
  );
};

export default ProfilePage;
