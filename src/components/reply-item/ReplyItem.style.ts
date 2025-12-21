import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'row',
    gap: '12px',
  },
  avatarContainer: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  verticalLine: {
    width: '2px',
    height: '100%',
    backgroundColor: tokens.colorNeutralStroke2,
  },
  avatar: {
    cursor: 'pointer',
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flexGrow: 1,
    paddingBottom: '16px',
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
  },
  usename: {
    margin: 0,
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: tokens.colorNeutralForeground1,
  },
  date: {
    fontSize: '0.8rem',
    color: tokens.colorNeutralForeground3,
  },
})