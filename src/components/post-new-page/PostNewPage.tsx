import { Button, Image, Input } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import Illustration from "../../assets/new-post.png";
import { useStyles } from "./PostNewPage.style";
import { usePostNewPage } from "./usePostNewPage";

const PostNewPage = () => {
  const classes = useStyles();
  const { t } = useTranslation();
  const { title, setTitle, onClickCreate } = usePostNewPage();

  return (
    <div className={classes.container}>
      <div className={classes.inner}>
        <h2 className={classes.title}>{t("page.postnew.title")}</h2>
        <p className={classes.subtitle}>{t("page.postnew.subtitle")}</p>

        <Image src={Illustration} className={classes.illustration} />

        <div className={classes.form}>
          <div className={classes.inputContainer}>
            <Input
              className={classes.titleInput}
              placeholder={t("page.postnew.title.placeholder")}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className={classes.actions}>
            <Button
              appearance="primary"
              shape="circular"
              onClick={onClickCreate}
              disabled={!title.trim()}
            >
              {t("page.postnew.button.create")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostNewPage;
