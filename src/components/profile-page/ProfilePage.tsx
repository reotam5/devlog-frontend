import { Avatar, Button, Tab, TabList } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import PostCard from "../post-card/PostCard";
import { useStyles } from "./ProfilePage.style";

interface ProfilePageProps {
  username?: string;
  userImage?: string;
  bio?: string;
}

const ProfilePage = ({ username, userImage, bio }: ProfilePageProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  const dummyPosts = [
    {
      content: "This is a post content",
      createdAt: "2023-10-01T12:00:00Z",
      username: "post_user_1",
      userImage: "",
    },
    {
      content: "This is another post content",
      createdAt: "2023-10-02T15:30:00Z",
      username: "post_user_2",
    },
    {
      content: "Yet another post content",
      createdAt: "2023-10-03T09:45:00Z",
      username: "post_user_3",
    },
    {
      content: "More posts here",
      createdAt: "2023-10-04T18:20:00Z",
      username: "post_user_4",
    },
  ];

  return (
    <div className={classes.container}>
      <div className={classes.separator} />
      <div className={classes.header}>
        <div className={classes.profileInfo}>
          <Avatar
            className={classes.avatar}
            name={username}
            size={120}
            image={{ src: userImage }}
          />
          <div className={classes.info}>
            <div className={classes.userDetails}>
              <h1 className={classes.username}>{username}</h1>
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
          <Tab value="posts">{t("page.profile.tab.logs")}</Tab>
        </TabList>
      </div>
      <div className={classes.postsContainer}>
        {dummyPosts.map((post, index) => (
          <PostCard key={index} hideAuthor {...post} />
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;
