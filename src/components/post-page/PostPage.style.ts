import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    height: "fit-content",
    paddingTop: "24px",
    paddingBottom: "48px",
  },
  header: {
    display: "flex",
    gap: "16px",
    flexDirection: "row",
    alignItems: "center",
  },
  emoji: {
    height: "82px",
    width: "82px",
    fontSize: "82px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  title: {
    color: tokens.colorNeutralForeground1,
    fontSize: "42px",
    fontWeight: "700",
    lineHeight: "42px",
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    wordBreak: "break-word",
    overflowWrap: "anywhere",
  },
  date: {
    color: tokens.colorNeutralForeground3,
    fontSize: "14px",
  },
  userInfo: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
  },
  avatar: {
    marginLeft: "8px",
    cursor: "pointer",
  },
  username: {
    color: tokens.colorNeutralForeground3,
    fontSize: "15px",
    cursor: "pointer",
  },
  content: {
    display: "grid",
    gridTemplateColumns: "3fr 1fr",
    gap: "24px",
    marginTop: "32px",

    "@media (max-width: 992px)": {
      gridTemplateColumns: "1fr",
    },
  },
  noPosts: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: tokens.colorNeutralBackground1,
    padding: "36px",
    borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke3}`,
  },
  noPostsTitle: {
    color: tokens.colorNeutralForeground4,
    fontSize: "18px",
  },
  noPostImage: {
    maxWidth: "400px",
    height: "auto",
    margin: "0 auto",
  },
  main: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    minWidth: '0px'
  },
  postSection: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusSmall,
    border: `1px solid ${tokens.colorNeutralStroke3}`,
  },
  editor: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusSmall,
    border: `1px solid ${tokens.colorNeutralStroke3}`,
    padding: "5px 5px 0px 5px",
  },
  side: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke3}`,
    height: "fit-content",
    position: "sticky",
    top: "24px",

    "@media (max-width: 992px)": {
      position: "static",
      top: "auto",
    },
  },
});
