import { makeStyles, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
    card: {
        width: "100%",
        maxWidth: "600px",
        margin: "0",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        padding: "0",
        overflow: "hidden",
        ":hover": {
            backgroundColor: tokens.colorNeutralBackground1Hover,
        },
    },
    imageContainer: {
        width: "100%",
        overflow: "hidden",
        backgroundColor: tokens.colorNeutralBackground3,
    },
    image: {
        width: "100%",
        height: "auto",
        display: "block",
        margin: "0",
    },
    content: {
        padding: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "4px",
    },
    title: {
        fontWeight: 600,
        fontSize: "14px",
        lineHeight: "20px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
    },
    description: {
        color: tokens.colorNeutralForeground2,
        fontSize: "12px",
        lineHeight: "16px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "-webkit-box",
        WebkitLineClamp: "2",
        WebkitBoxOrient: "vertical",
    },
    siteName: {
        color: tokens.colorNeutralForeground3,
        fontSize: "11px",
        lineHeight: "14px",
    },
    skeleton: {
        width: "100%",
        maxWidth: "600px",
        height: "200px",
        margin: "0",
    },
});
