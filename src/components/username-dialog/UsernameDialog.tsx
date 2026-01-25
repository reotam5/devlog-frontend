import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Input,
    Spinner,
    Field,
    makeStyles,
    shorthands,
    tokens,
} from "@fluentui/react-components";
import { useMutation } from "@apollo/client/react";
import React, { useState, useEffect } from "react";
import { updateUserMutation } from "../../helpers/graphql/mutations";
import { MeDocument, UserDocument } from "../../helpers/graphql/generated/graphql";

const useStyles = makeStyles({
    content: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("16px"),
    },
    error: {
        color: tokens.colorPaletteRedForeground1,
        fontSize: tokens.fontSizeBase200,
    },
});

interface UsernameDialogProps {
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    currentUser: {
        id: string;
        username?: string | null;
    };
    closable?: boolean;
}

const UsernameDialog: React.FC<UsernameDialogProps> = ({
    open,
    onOpenChange,
    currentUser,
    closable = true,
}) => {
    const classes = useStyles();
    const [username, setUsername] = useState(currentUser.username || "");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open) {
            setUsername(currentUser.username || "");
            setError(null);
        }
    }, [currentUser, open]);

    const [updateUser, { loading }] = useMutation(updateUserMutation, {
        refetchQueries: [
            { query: MeDocument },
            { query: UserDocument, variables: { userId: currentUser.id } }
        ],
        onCompleted: () => {
            onOpenChange?.(false);
            setError(null);
        },
        onError: (err) => {
            if (err.message.includes("duplicate key")) {
                setError("This username is already taken");
            } else {
                setError(err.message || "Failed to update username");
            }
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const trimmedUsername = username.trim();

        if (!trimmedUsername) {
            setError("Username is required");
            return;
        }

        if (trimmedUsername.length < 3) {
            setError("Username must be at least 3 characters long");
            return;
        }

        try {
            await updateUser({
                variables: {
                    request: {
                        id: currentUser.id,
                        username: trimmedUsername,
                    },
                },
            });
        } catch (err: unknown) {
            // Error is handled by onError callback
            console.error("Error updating username:", err);
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(_, data) => onOpenChange?.(data.open)}
            modalType={closable ? "modal" : "alert"}
        >
            <DialogSurface>
                <form onSubmit={handleSubmit}>
                    <DialogBody>
                        <DialogTitle>{closable ? "Change Username" : "Create Username"}</DialogTitle>
                        <DialogContent className={classes.content}>
                            {!closable && (
                                <div style={{ color: tokens.colorNeutralForeground2, marginBottom: "8px" }}>
                                    You need to set a username to continue.
                                </div>
                            )}


                            <Field label="Username" required validationMessage={error ? error : undefined}>
                                <Input
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                    disabled={loading}
                                />
                            </Field>
                        </DialogContent>
                        <DialogActions>
                            {closable && (
                                <DialogTrigger disableButtonEnhancement>
                                    <Button appearance="secondary" disabled={loading}>
                                        Cancel
                                    </Button>
                                </DialogTrigger>
                            )}
                            <Button type="submit" appearance="primary" disabled={loading || !username.trim()}>
                                {loading ? <Spinner size="tiny" /> : "Save"}
                            </Button>
                        </DialogActions>
                    </DialogBody>
                </form>
            </DialogSurface>
        </Dialog>
    );
};

export default UsernameDialog;
