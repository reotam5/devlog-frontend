import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "56px 20px",
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    minHeight: "320px",
  },

  inner: {
    width: "100%",
    maxWidth: "720px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    alignItems: "center",
  },

  icon: {
    color: tokens.colorBrandForeground1,
    fontSize: "64px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: tokens.colorNeutralForeground1,
    fontSize: "28px",
    fontWeight: 700,
    margin: 0,
  },

  subtitle: {
    color: tokens.colorNeutralForeground3,
    fontSize: "15px",
    margin: 0,
    maxWidth: "560px",
  },

  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    marginTop: "12px",
  },
});
