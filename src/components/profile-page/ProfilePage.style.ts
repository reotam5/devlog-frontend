import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: '16px',
  },
  separator: {
    height: '1px',
    width: '100%',
    backgroundColor: tokens.colorNeutralStroke2,
    boxShadow: `0 0 0 100vmax ${tokens.colorNeutralStroke2}`,
    clipPath: 'inset(0 -100vmax)',
  },
  header: {
    paddingTop: '16px',
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: `0 0 0 100vmax ${tokens.colorNeutralBackground1}`,
    clipPath: 'inset(0 -100vmax)',
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'start',
    gap: '28px',

    '@media (max-width: 600px)': {
      flexDirection: 'column',
      gap: '12px',
    },
  },
  avatar: {
    flexShrink: 0,
    cursor: 'pointer',

    '@media (max-width: 600px)': {
      height: '85px',
      width: '85px',
    }
  },
  info: {
    display: 'flex',
    flexDirection: 'row',
    gap: '8px',
    overflow: 'hidden',
    alignItems: 'start',
    justifyContent: 'space-between',
    flexGrow: 1,
  },
  userDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    overflow: 'hidden',
  },
  followButton: {

  },
  username: {
    margin: 0,
    fontSize: '1.5rem',
    fontWeight: '700',
    wordBreak: 'break-word'
  },
  bioContainer: {},
  bio: {
    margin: 0,
    fontSize: '1rem',
  },
  postsContainer: {
    paddingTop: '32px',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',

    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  }
});