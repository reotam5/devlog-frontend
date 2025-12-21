import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    padding: '16px',
    width: '300px'
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
  },
  avatar: {
    flexShrink: 0,
    cursor: 'pointer',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    overflow: 'hidden',
  },
  username: {
    margin: 0,
    fontSize: '1rem',
    fontWeight: '700',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    gap: '8px',
  },
  followButton: {},
  bioContainer: {},
  bio: {
    margin: 0,
    fontSize: '14px',
    color: tokens.colorNeutralForeground3,
  },
})
