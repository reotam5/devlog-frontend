import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from "@fluentui/react-components";
import {
  Search20Regular,
  WeatherMoon20Regular,
  WeatherSunny20Regular,
} from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import logo from "../../assets/logo.png";
import { useStyles } from "./Header.style";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { useHeaderComponent } from "./useHeaderComponent";
import CreatePostDialog from "../create-post-dialog/CreatePostDialog";

interface HeaderProps {
  theme?: "light" | "dark";
}

const Header = ({ theme = "light" }: HeaderProps) => {
  const classes = useStyles();
  const { t } = useTranslation();
  const {
    onClickLogin,
    onClickLogo,
    onClickSearch,
    onClickCreatePost,
    setTheme,
    isLoggedIn,
    user,
    onClickAvatar,
    isCreatePostOpen,
    onCloseCreatePost
  } = useHeaderComponent();

  return (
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
        <Menu>
          <MenuTrigger disableButtonEnhancement>
            <MenuButton
              icon={
                theme == "light" ? (
                  <WeatherSunny20Regular />
                ) : (
                  <WeatherMoon20Regular />
                )
              }
              appearance="transparent"
            />
          </MenuTrigger>
          <MenuPopover>
            <MenuList>
              <MenuItem onClick={() => setTheme?.("light")}>
                {t("settings.theme.light")}
              </MenuItem>
              <MenuItem onClick={() => setTheme?.("dark")}>
                {t("settings.theme.dark")}
              </MenuItem>
              <MenuItem onClick={() => setTheme?.("system")}>
                {t("settings.theme.system")}
              </MenuItem>
            </MenuList>
          </MenuPopover>
        </Menu>

        <Button
          icon={<Search20Regular />}
          appearance="transparent"
          onClick={() => onClickSearch?.()}
        />

        {/* if loggedin, show avatar else show login button */}
        {isLoggedIn ? (
          <PositionedAvatar
            className={classes.avatar}
            name={user?.name ?? ""}
            src={user?.picture}
            positionX={user?.avatarPositionX}
            positionY={user?.avatarPosition}
            scale={user?.avatarScale}
            size={24}
            onClick={onClickAvatar}
          />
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
  );
};

export default Header;
