import { makeStyles, shorthands, tokens } from "@fluentui/react-components";

export const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("24px"),
        width: "100%",
    },
    searchControls: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("12px"),
        padding: '16px 0',
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: `0 0 0 100vmax ${tokens.colorNeutralBackground1}`,
        clipPath: 'inset(0 -100vmax)',
    },
    searchInput: {
        width: "100%",
    },
    filtersRow: {
        display: "flex",
        flexDirection: "row",
        ...shorthands.gap("12px"),
        alignItems: "center",
        flexWrap: "nowrap",

        '@media (max-width: 400px)': {
            flexWrap: "wrap",

            "> *": {
                flex: 1,
            }
        }
    },
    filterRow: {
        display: "flex",
        flexDirection: "row",
        ...shorthands.gap("12px"),
        alignItems: "center",
    },
    filterLabel: {
        fontWeight: tokens.fontWeightSemibold,
        fontSize: tokens.fontSizeBase300,
        minWidth: "80px",
    },
    combobox: {
        flex: 1,
        minWidth: "200px",
    },
    sortDropdown: {
        minWidth: "150px",
    },
    selectedTagsContainer: {
        display: "flex",
        flexWrap: "wrap",
        ...shorthands.gap("8px"),
    },
    resultsContainer: {
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "16px",

        "@media (min-width: 769px)": {
            gridTemplateColumns: "repeat(2, 1fr)",
        },
    },
    resultsHeader: {
        fontSize: tokens.fontSizeBase400,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground2,
    },
    emptyState: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...shorthands.padding("60px", "20px"),
        textAlign: "center",
        gridColumn: "1 / -1",
    },
    emptyStateIcon: {
        fontSize: "48px",
        marginBottom: "16px",
        color: tokens.colorNeutralForeground3,
    },
    emptyStateTitle: {
        fontSize: tokens.fontSizeBase500,
        fontWeight: tokens.fontWeightSemibold,
        marginBottom: "8px",
    },
    emptyStateDescription: {
        fontSize: tokens.fontSizeBase300,
        color: tokens.colorNeutralForeground2,
    },
    scrollSentinel: {
        height: "1px",
        width: "100%",
        gridColumn: "1 / -1",
    },
    loadingMore: {
        display: "flex",
        justifyContent: "center",
        ...shorthands.padding("20px"),
        gridColumn: "1 / -1",
    },
    endOfResults: {
        textAlign: "center",
        ...shorthands.padding("20px"),
        fontSize: tokens.fontSizeBase300,
        color: tokens.colorNeutralForeground3,
        gridColumn: "1 / -1",
    },
    tagIconContainer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "20px",
        height: "20px",
        marginRight: "8px",
    },
    tagIcon: {
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain",
    },
    selectedTagIcon: {
        width: "16px",
        height: "16px",
        marginRight: "4px",
        objectFit: "contain",
    }
});
