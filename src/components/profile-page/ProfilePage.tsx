import { Button, Tab, TabList } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import BannerImage from "../banner-image/BannerImage";
import EditProfileDialog from "../edit-profile-dialog/EditProfileDialog";
import { FollowListDialog } from "../follow-list-dialog/FollowListDialog";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { useStyles } from "./ProfilePage.style";
import { useProfilePage } from "./useProfilePage";
import { useLocation, useNavigate } from "@tanstack/react-router";
import type { FC, PropsWithChildren } from "react";
import { useMemo } from "react";

const ProfilePage: FC<PropsWithChildren> = ({ children }) => {
  const classes = useStyles();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { bio, name, picture, isMe, onClickFollow, userId, username, banner, bannerPosition, bannerPositionX, bannerScale, avatarPosition, avatarPositionX, avatarScale, followerCount, followingCount, isFollowing, isFollowDialogOpen, setIsFollowDialogOpen, followDialogTab, openFollowers, openFollowing } =
    useProfilePage();
  const location = useLocation();

  const selectedTab = useMemo(() => {
    if (location.pathname.endsWith('/settings')) return 'settings';
    return 'posts';
  }, [location.pathname]);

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
              name={name ?? ""}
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
                <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
                  <div
                    style={{ cursor: "pointer", display: "flex", gap: 4, alignItems: "center" }}
                    onClick={openFollowers}
                  >
                    <span style={{ fontWeight: "bold" }}>{followerCount}</span>
                    <span style={{ color: "#666" }}>{t("auth.followers")}</span>
                  </div>
                  <div
                    style={{ cursor: "pointer", display: "flex", gap: 4, alignItems: "center" }}
                    onClick={openFollowing}
                  >
                    <span style={{ fontWeight: "bold" }}>{followingCount}</span>
                    <span style={{ color: "#666" }}>{t("auth.following")}</span>
                  </div>
                </div>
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
                  appearance={isFollowing ? "outline" : "secondary"}
                  size="large"
                  shape="circular"
                  onClick={onClickFollow}
                >
                  {isFollowing ? t("auth.following") : t("auth.follow")}
                </Button>
              )}
            </div>
          </div>
          <TabList
            selectedValue={selectedTab}
            onTabSelect={(_, data) => {
              if (data.value === 'settings') {
                navigate({ to: "/users/$username/settings", params: { username: username || "" } });
              } else {
                navigate({ to: "/users/$username/posts", params: { username: username || "" } });
              }
            }}
          >
            <Tab value="posts">
              {t("page.profile.tab.posts")}
            </Tab>
            {isMe && (
              <Tab value="settings">
                {t("header.menu.settings")}
              </Tab>
            )}
          </TabList>
        </div>
        <div className={selectedTab === 'posts' ? classes.postsContainer : classes.settingsContainer}>
          {children}
        </div>
      </div>
      <FollowListDialog
        userId={userId || ""}
        open={isFollowDialogOpen}
        onOpenChange={setIsFollowDialogOpen}
        initialTab={followDialogTab}
      />
    </div>
  );
};

export default ProfilePage;
