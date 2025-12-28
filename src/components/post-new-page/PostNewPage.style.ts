import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "56px 20px",
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },

  inner: {
    width: "100%",
    maxWidth: "720px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    alignItems: "center",
  },

  title: {
    color: tokens.colorNeutralForeground1,
    fontSize: "36px",
    fontWeight: 700,
    margin: 0,
  },

  subtitle: {
    color: tokens.colorNeutralForeground3,
    fontSize: "15px",
    margin: 0,
  },

  illustration: {
    width: "100%",
    maxWidth: "400px",
    height: "auto",
  },

  form: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    alignItems: "center",
    marginTop: "6px",
  },

  inputContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
  },

  titleInput: {
    width: "100%",
    maxWidth: "560px",
    height: "46px",
    fontSize: "15px",
  },

  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    marginTop: "24px",
  },
});
