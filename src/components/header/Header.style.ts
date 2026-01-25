import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  header: {
    maxWidth: '1200px',
    margin: '0px auto',
    height: '62px',
    padding: '0px 25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: tokens.colorNeutralBackground1,

    '@media (min-width: 769px)': {
      padding: '0px 40px',
    },

    '@media (max-width: 576px)': {
      padding: '0px 20px',
    },
  },

  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',

    fontWeight: '600',
    fontSize: '22px',
    color: tokens.colorNeutralForeground1,
    cursor: 'pointer',
  },

  logo: {
    height: '20px',
  },

  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },

  avatar: {
    cursor: "pointer",
  }
});