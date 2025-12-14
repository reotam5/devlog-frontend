import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  subHeader: {
    zIndex: 100,
    position: 'sticky',
    top: '0px',
    height: '46px',
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  tablist: {
    maxWidth: '1200px',
    margin: '0px auto',
    padding: '0px 25px',
    left: '-13px',

    '@media (min-width: 769px)': {
      padding: '0px 40px',
    },

    '@media (max-width: 576px)': {
      padding: '0px 20px',
    },
  }
})