import { useStyles } from "./PageLayout.style";

const PageLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <div className={classes.content}>
        {children}
      </div>
    </div>
  )
}

export default PageLayout;