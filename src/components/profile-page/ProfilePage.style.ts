import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: '16px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    position: 'relative',
  },
  bannerContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: '6 / 1', // Match editor aspect ratio for consistent positioning
    maxHeight: '200px', // Cap height on large screens
    backgroundColor: tokens.colorNeutralBackground2,
    boxShadow: `0 0 0 100vmax ${tokens.colorNeutralBackground2}`,
    clipPath: 'inset(0 -100vmax)',
    overflow: 'hidden',
  },
  separator: {
    height: '1px',
    width: '100%',
    backgroundColor: tokens.colorNeutralStroke2,
    boxShadow: `0 0 0 100vmax ${tokens.colorNeutralStroke2}`,
    clipPath: 'inset(0 -100vmax)',
  },
  profileContainer: {
    position: 'relative',
    padding: '0 16px',
    boxSizing: 'border-box',
  },
  header: {
    width: '100%',
  },
  profileInfo: {
    display: 'flex',
    flexDirection: 'row',
    gap: '8px',
    paddingTop: '8px',
    paddingBottom: '8px',
  },
  avatarContainer: {
    position: 'relative',
    zIndex: 100,
    marginTop: '-60px',
  },
  avatar: {
    border: `4px solid ${tokens.colorNeutralBackground1}`,
    borderRadius: '50%',
    flexShrink: 0,
    cursor: 'pointer',
    height: '100px !important',
    width: '100px !important',
  },
  info: {
    display: 'flex',
    flexDirection: 'row',
    gap: '8px',
    overflow: 'hidden',
    alignItems: 'start',
    justifyContent: 'space-between',
    flexGrow: 1,
    paddingTop: '16px',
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
    backgroundColor: tokens.colorBrandBackground2,
    boxShadow: `0 0 0 100vmax ${tokens.colorBrandBackground2}`,
    clipPath: 'inset(0 -100vmax -100vmax -100vmax)',

    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  settingsContainer: {
    paddingTop: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    backgroundColor: tokens.colorBrandBackground2,
    boxShadow: `0 0 0 100vmax ${tokens.colorBrandBackground2}`,
    clipPath: 'inset(0 -100vmax -100vmax -100vmax)',
    minHeight: '400px',
  }
});