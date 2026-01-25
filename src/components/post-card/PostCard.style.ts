import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  postCard: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '12px',
  },
  emoji: {
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground1,
    height: '92px',
    width: '92px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    cursor: 'pointer',

    '@media (max-width: 576px)': {
      height: '72px',
      width: '72px',
      fontSize: '28px',
    },

    "& img": {
      maxWidth: "80%",
      maxHeight: "80%",
      objectFit: "contain",
    }
  },
  content: {
    overflow: 'hidden',
    width: '100%',
  },
  title: {
    color: tokens.colorNeutralForeground1,
    fontSize: '16px',
    fontWeight: '700',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    marginBottom: '8px',
    wordBreak: 'break-word',
    overflowWrap: 'anywhere',
    cursor: 'pointer',
  },
  meta: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  metatext: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '5px',

    '> span': {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    }
  },
  avatar: {
    cursor: 'pointer',
  },
  authorName: {
    cursor: 'pointer',
  }
});