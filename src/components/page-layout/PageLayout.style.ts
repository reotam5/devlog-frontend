import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    backgroundColor: tokens.colorBrandBackground2,
    minHeight: "100vh",
    paddingBottom: "40px",
  },
  content: {
    maxWidth: "1200px",
    margin: "0px auto",
    padding: "0px 25px",

    "@media (min-width: 769px)": {
      padding: "0px 40px",
    },

    "@media (max-width: 576px)": {
      padding: "0px 20px",
    },
  },
});
