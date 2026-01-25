import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "1rem",
  },
  authorInfo: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "8px",
  },
  avatar: {
    flexShrink: 0,
    cursor: "pointer",
  },
  username: {
    fontSize: "0.9rem",
    fontWeight: "600",
    color: tokens.colorNeutralForeground1,
    cursor: "pointer",
  },
  date: {
    fontSize: "0.8rem",
    color: tokens.colorNeutralForeground3,
  },
  content: {
    overflowX: "hidden",
    width: "100%",
  },
  actions: {},
  actionsTop: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  replyToggle: {
    fontSize: "0.85rem",
    fontWeight: "400",
    color: tokens.colorNeutralForeground3,
    paddingLeft: "4px",
  },
  replies: {},
  replyInput: {
    borderRadius: tokens.borderRadiusSmall,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});
