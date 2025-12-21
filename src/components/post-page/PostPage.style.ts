import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    height: "fit-content",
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
  },
  username: {
    color: tokens.colorNeutralForeground3,
    fontSize: "15px",
  },
  content: {
    display: "grid",
    gridTemplateColumns: "3fr 1fr",
    gap: "24px",
    marginTop: "32px",

    '@media (max-width: 992px)': {
      gridTemplateColumns: "1fr",
    }
  },
  main: {
    borderRadius: tokens.borderRadiusSmall,
    backgroundColor: tokens.colorNeutralBackground1,
  },
  side: {
    backgroundColor: tokens.colorNeutralBackground1,
    height: "fit-content",
    position: "sticky",
    top: "24px",

    '@media (max-width: 992px)': {
      position: "static",
      top: "auto",
    }
  },
});