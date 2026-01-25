import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Label,
    Radio,
    RadioGroup,
    makeStyles,
    shorthands,
    tokens,
} from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { useSettings } from "../../hooks/useSettings";
import type { Theme } from "../../helpers/graphql/generated/graphql";
import { useAuth } from "../../hooks/useAuth";
import { useMutation } from "@apollo/client/react";
import { deleteUserMutation } from "../../helpers/graphql/mutations";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import UsernameDialog from "../username-dialog/UsernameDialog";

const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        width: "100%",
        gridColumnStart: 1,
        gridColumnEnd: -1, // Span all columns in the parent grid
    },
    section: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        ...shorthands.padding("24px"),
        ...shorthands.borderRadius(tokens.borderRadiusLarge),
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
    },
    sectionTitle: {
        fontSize: tokens.fontSizeBase500,
        fontWeight: tokens.fontWeightSemibold,
        marginBlockStart: 0,
        marginBlockEnd: 0,
    },
    deleteButton: {
        color: tokens.colorPaletteRedForeground1,
        ...shorthands.borderColor(tokens.colorPaletteRedBorder1),
        '&:hover': {
            backgroundColor: tokens.colorPaletteRedBackground1,
            color: tokens.colorPaletteRedForeground1,
            ...shorthands.borderColor(tokens.colorPaletteRedBorder1),
        },
        '&:hover:active': {
            backgroundColor: tokens.colorPaletteRedBackground2,
        },
    },
    radioGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
    },
});

const SettingsTab = () => {
    const classes = useStyles();
    const { t } = useTranslation();
    const { settings, updateSetting } = useSettings();
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [isUsernameDialogOpen, setIsUsernameDialogOpen] = useState(false);

    const [deleteUser, { loading: isDeleting }] = useMutation(deleteUserMutation, {
        onCompleted: () => {
            logout();
            navigate({ to: "/" });
        },
    });

    const handleDeleteAccount = async () => {
        try {
            await deleteUser();
        } catch (error) {
            console.error("Failed to delete account:", error);
        }
    };

    return (
        <div className={classes.container}>
            <section className={classes.section}>
                <h2 className={classes.sectionTitle}>{t("page.settings.section.appearance")}</h2>
                <div className={classes.radioGroup}>
                    <Label id="theme-selection-label">{t("page.settings.section.appearance")}</Label>
                    <RadioGroup
                        aria-labelledby="theme-selection-label"
                        value={settings.theme}
                        onChange={(_, data) => updateSetting({ theme: data.value as Theme })}
                    >
                        <Radio value="LIGHT" label={t("settings.theme.light")} />
                        <Radio value="DARK" label={t("settings.theme.dark")} />
                        <Radio value="SYSTEM" label={t("settings.theme.system")} />
                    </RadioGroup>
                </div>
            </section>

            <section className={classes.section}>
                <h2 className={classes.sectionTitle}>{t("page.settings.section.language")}</h2>
                <RadioGroup
                    value={settings.language}
                    onChange={(_, data) => updateSetting({ language: data.value })}
                >
                    <Radio value="en" label="English" />
                </RadioGroup>
            </section>

            <section className={classes.section}>
                <h2 className={classes.sectionTitle}>{t("page.settings.section.account")}</h2>

                <div style={{ marginBottom: "16px" }}>
                    <div style={{ fontSize: tokens.fontSizeBase300, fontWeight: tokens.fontWeightSemibold, marginBottom: "8px" }}>
                        Username
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px", color: tokens.colorNeutralForeground2 }}>
                        <span>@{user?.username}</span>
                        <Button appearance="secondary" size="small" onClick={() => setIsUsernameDialogOpen(true)}>
                            Change Username
                        </Button>
                    </div>
                </div>

                <Dialog modalType="modal">
                    <DialogTrigger disableButtonEnhancement>
                        <Button className={classes.deleteButton} appearance="outline">
                            {t("page.settings.button.deleteAccount")}
                        </Button>
                    </DialogTrigger>
                    <DialogSurface>
                        <DialogBody>
                            <DialogTitle>{t("page.settings.deleteAccount.confirm.title")}</DialogTitle>
                            <DialogContent>
                                {t("page.settings.deleteAccount.confirm.description")}
                            </DialogContent>
                            <DialogActions>
                                <DialogTrigger disableButtonEnhancement>
                                    <Button appearance="secondary">Cancel</Button>
                                </DialogTrigger>
                                <Button
                                    appearance="outline"
                                    className={classes.deleteButton}
                                    onClick={handleDeleteAccount}
                                    disabled={isDeleting}
                                >
                                    {isDeleting ? "Deleting..." : t("page.settings.deleteAccount.confirm.button")}
                                </Button>
                            </DialogActions>
                        </DialogBody>
                    </DialogSurface>
                </Dialog>

                {user && (
                    <UsernameDialog
                        open={isUsernameDialogOpen}
                        onOpenChange={setIsUsernameDialogOpen}
                        currentUser={user}
                        closable={true}
                    />
                )}
            </section>
        </div>
    );
};

export default SettingsTab;
