import { Avatar, Button, Menu, MenuButton, MenuItem, MenuList, MenuPopover, MenuTrigger } from "@fluentui/react-components";
import { Search20Regular, WeatherMoon20Regular, WeatherSunny20Regular } from "@fluentui/react-icons";
import { useTranslation } from "react-i18next";
import logo from '../../assets/logo.png';
import { useStyles } from "./Header.style";

interface HeaderProps {
  isLoggedIn?: boolean;
  username?: string;
  userImage?: string;
  theme?: 'light' | 'dark';

  setTheme?: (theme: 'light' | 'dark' | 'system') => void;
  onClickSearch?: () => void;
  onClickLogin?: () => void;
  onClickLogo?: () => void;
}

const Header = ({
  theme = 'light',
  isLoggedIn = false,
  username = 'User',
  userImage,
  setTheme,
  onClickSearch,
  onClickLogin,
  onClickLogo
}: HeaderProps) => {
  const classes = useStyles();
  const { t } = useTranslation();

  return (
    <header className={classes.header}>
      <div className={classes.logoContainer} onClick={() => onClickLogo?.()} tabIndex={0}>
        <img src={logo} alt="Logo" className={classes.logo} />
        <h1>{t('app.name')}</h1>
      </div>

      <div className={classes.actions}>
        <Menu>
          <MenuTrigger disableButtonEnhancement>
            <MenuButton icon={theme == 'light' ? <WeatherSunny20Regular /> : <WeatherMoon20Regular />} appearance="transparent" />
          </MenuTrigger>
          <MenuPopover>
            <MenuList>
              <MenuItem onClick={() => setTheme?.('light')}>{t('settings.theme.light')}</MenuItem>
              <MenuItem onClick={() => setTheme?.('dark')} >{t('settings.theme.dark')}</MenuItem>
              <MenuItem onClick={() => setTheme?.('system')}>{t('settings.theme.system')}</MenuItem>
            </MenuList>
          </MenuPopover>
        </Menu>

        <Button icon={<Search20Regular />} appearance="transparent" onClick={() => onClickSearch?.()} />

        {isLoggedIn ? (
          <Avatar name={username} image={{ src: userImage }} />
        ) : (
          <Button appearance="primary" shape="circular" onClick={() => onClickLogin?.()}>{t('auth.login')}</Button>
        )}
      </div>
    </header>
  );
};

export default Header;  