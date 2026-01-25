import { FluentProvider, webDarkTheme, webLightTheme } from "@fluentui/react-components";
import { type FC, type PropsWithChildren, useMemo } from "react";
import { useSettings } from "../../hooks/useSettings";

const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
    const { settings } = useSettings();

    const theme = useMemo(() => {
        if (settings.theme === "SYSTEM") {
            return window.matchMedia("(prefers-color-scheme: dark)").matches
                ? webDarkTheme
                : webLightTheme;
        }
        return settings.theme === "DARK" ? webDarkTheme : webLightTheme;
    }, [settings.theme]);

    // Use a second provider to apply the theme to the entire app
    return (
        <FluentProvider theme={theme} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {children}
        </FluentProvider>
    );
};

export default ThemeProvider;
