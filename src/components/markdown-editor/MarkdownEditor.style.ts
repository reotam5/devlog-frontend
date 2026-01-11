import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  tablist: {
    ">button": {
      paddingTop: "0px",
    },
  },
  toolbar: {
    backgroundColor: "transparent",
    borderRadius: "0px !important",
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexWrap: "wrap",
  },
  contentEditable: {},
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    padding: "12px",
  },
});
