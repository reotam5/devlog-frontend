import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
  container: {
    paddingTop: '32px',
  },
  categoryTitle: {
    fontSize: '38px',
    fontWeight: '700',
    marginBottom: '32px',
    color: tokens.colorNeutralForeground1,
  },
  postsList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',

    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  buttonContainer: {
    marginTop: '24px',
    display: 'flex',
    justifyContent: 'center',
  }
});