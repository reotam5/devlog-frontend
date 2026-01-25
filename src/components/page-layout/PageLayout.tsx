import { useStyles } from "./PageLayout.style";

const PageLayout: React.FC<React.PropsWithChildren & { color?: string }> = ({ children, color }) => {
  const classes = useStyles();

  return (
    <div className={classes.container} style={{ backgroundColor: color }}>
      <div className={classes.content}>
        {children}
      </div>
    </div>
  )
}

export default PageLayout;