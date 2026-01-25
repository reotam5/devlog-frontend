import {
  Button,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from "@fluentui/react-components";
import {
  Search20Regular,
} from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import logo from "../../assets/logo.png";
import { useStyles } from "./Header.style";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { useHeaderComponent } from "./useHeaderComponent";
import CreatePostDialog from "../create-post-dialog/CreatePostDialog";

interface HeaderProps { }

const Header = (_props: HeaderProps) => {
  const classes = useStyles();
  const { t } = useTranslation();
  const {
    onClickLogin,
    onClickLogo,
    onClickSearch,
    onClickCreatePost,
    isLoggedIn,
    user,
    onClickAvatar,
    onClickLogout,
    onClickSettings,
    isCreatePostOpen,
    onCloseCreatePost
  } = useHeaderComponent();

  return (
    <div className={classes.outerContainer}>
      <header className={classes.header}>
        <div
          className={classes.logoContainer}
          onClick={() => onClickLogo?.()}
          tabIndex={0}
        >
          <img src={logo} alt="Logo" className={classes.logo} />
          <h1>{t("app.name")}</h1>
        </div>

        <div className={classes.actions}>

          <Button
            icon={<Search20Regular />}
            appearance="transparent"
            onClick={() => onClickSearch?.()}
          />

          {/* if loggedin, show avatar menu else show login button */}
          {isLoggedIn ? (
            <Menu>
              <MenuTrigger disableButtonEnhancement>
                <PositionedAvatar
                  className={classes.avatar}
                  name={user?.name ?? ""}
                  src={user?.picture}
                  positionX={user?.avatarPositionX}
                  positionY={user?.avatarPosition}
                  scale={user?.avatarScale}
                  size={32}
                />
              </MenuTrigger>
              <MenuPopover>
                <MenuList>
                  <MenuItem onClick={onClickAvatar}>{t("header.menu.profile")}</MenuItem>
                  <MenuItem onClick={onClickSettings}>{t("header.menu.settings")}</MenuItem>
                  <MenuItem onClick={onClickLogout}>{t("header.menu.logout")}</MenuItem>
                </MenuList>
              </MenuPopover>
            </Menu>
          ) : (
            <Button
              appearance="primary"
              shape="circular"
              onClick={() => onClickLogin?.()}
            >
              {t("auth.login")}
            </Button>
          )}

          {/* if loggedin, show create post button */}
          {isLoggedIn && (
            <>
              <Button
                appearance="primary"
                shape="circular"
                onClick={onClickCreatePost}
              >
                {t("header.button.create.post")}
              </Button>
              <CreatePostDialog
                open={isCreatePostOpen}
                onOpenChange={(open) => !open && onCloseCreatePost()}
              />
            </>
          )}
        </div>
      </header>
    </div>
  );
};

export default Header;
