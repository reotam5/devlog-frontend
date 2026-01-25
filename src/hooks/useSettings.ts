import { useMutation } from "@apollo/client/react";
import { useCallback, useEffect, useMemo } from "react";
import type { Theme, UpdateUserMutationVariables } from "../helpers/graphql/generated/graphql";
import { updateUserMutation } from "../helpers/graphql/mutations";
import { meQuery } from "../helpers/graphql/queries";
import { useAuth } from "./useAuth";

export const useSettings = () => {
    const { user, isLoggedIn } = useAuth();
    const [updateUser] = useMutation(updateUserMutation, {
        refetchQueries: [{ query: meQuery }],
    });

    const settings = useMemo(() => {
        return {
            theme: (user?.settings?.theme ?? "SYSTEM") as Theme,
            language: user?.settings?.language ?? "en",
        };
    }, [user?.settings]);

    const updateSetting = useCallback(
        async (update: Partial<{ theme: Theme; language: string }>) => {
            if (!isLoggedIn || !user) return;

            const variables: UpdateUserMutationVariables = {
                request: {
                    id: user.id,
                    settings: {
                        ...settings,
                        ...update,
                    },
                },
            };

            try {
                await updateUser({ variables });
            } catch (error) {
                console.error("Failed to update settings:", error);
            }
        },
        [isLoggedIn, user, settings, updateUser]
    );

    // Apply theme to document
    useEffect(() => {
        const root = window.document.documentElement;
        const theme = settings.theme;

        if (theme === "SYSTEM") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            root.classList.remove("light", "dark");
            root.classList.add(systemTheme);
        } else {
            root.classList.remove("light", "dark");
            root.classList.add(theme === "DARK" ? "dark" : "light");
        }
    }, [settings.theme]);

    // Apply language (if i18next is used)
    useEffect(() => {
        // i18n logic here if needed, but usually handled by i18next direct calls or a provider
    }, [settings.language]);

    return {
        settings,
        updateSetting,
    };
};
