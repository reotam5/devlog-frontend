import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
    container: {
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "16px",
        paddingTop: "16px",
        width: "100%",

        "@media (min-width: 769px)": {
            gridTemplateColumns: "repeat(2, 1fr)",
        },
    },
    emptyState: {
        textAlign: "center",
        color: tokens.colorNeutralForeground2,
        marginTop: "32px",
        gridColumn: "1 / -1",
    },
    loadingMore: {
        gridColumn: "1 / -1",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        paddingTop: "20px",
        paddingBottom: "20px",
    },
});
