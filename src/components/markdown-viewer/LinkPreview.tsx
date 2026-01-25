import { useQuery } from "@apollo/client/react";
import { Card, Text, Skeleton } from "@fluentui/react-components";
import { linkPreviewQuery } from "../../helpers/graphql/queries";
import { useStyles } from "./LinkPreview.style";

interface LinkPreviewProps {
    url: string;
}

export const LinkPreview = ({ url }: LinkPreviewProps) => {
    const classes = useStyles();
    const { data, loading, error } = useQuery(linkPreviewQuery, {
        variables: { url },
    });

    if (loading) {
        return <Skeleton className={classes.skeleton} />;
    }

    if (error || !data?.linkPreview) {
        return (
            <a href={url} target="_blank" rel="noopener noreferrer">
                {url}
            </a>
        );
    }

    const { title, description, image, siteName } = data.linkPreview;

    return (
        <Card className={classes.card} onClick={() => window.open(url, "_blank")}>
            {image && (
                <div className={classes.imageContainer}>
                    <img src={image} alt="Preview" className={classes.image} />
                </div>
            )}
            <div className={classes.content}>
                <Text className={classes.title}>{title || url}</Text>
                {description && (
                    <Text className={classes.description}>{description}</Text>
                )}
                <Text className={classes.siteName}>
                    {siteName || new URL(url).hostname}
                </Text>
            </div>
        </Card>
    );
};
