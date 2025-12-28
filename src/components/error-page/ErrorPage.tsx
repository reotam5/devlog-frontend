import { Button } from "@fluentui/react-components";
import { ErrorCircle24Regular } from "@fluentui/react-icons";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useStyles } from "./ErrorPage.style";

const ErrorPage = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className={classes.container}>
      <div className={classes.inner}>
        <div className={classes.icon} aria-hidden>
          <ErrorCircle24Regular />
        </div>
        <h1 className={classes.title}>{t("page.error.title")}</h1>
        <p className={classes.subtitle}>{t("page.error.description")}</p>
        <div className={classes.actions}>
          <Button appearance="primary" onClick={() => navigate({ to: "/" })}>
            {t("page.error.button.home")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
