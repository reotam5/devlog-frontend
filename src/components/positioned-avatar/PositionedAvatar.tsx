import { Avatar, makeStyles, tokens } from "@fluentui/react-components";
import React, { useEffect, useState } from "react";

const useStyles = makeStyles({
    container: {
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: tokens.colorNeutralBackground3,
        borderRadius: '50%',
        flexShrink: 0,
    },
    image: {
        width: '100%',
        height: '100%',
        backgroundRepeat: 'no-repeat',
    },
});

interface PositionedAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string | null;
    name?: string;
    positionX?: number | null;
    positionY?: number | null;
    scale?: number | null;
    size?: number;
    className?: string;
}

const PositionedAvatar = React.forwardRef<HTMLDivElement, PositionedAvatarProps>(({
    src,
    name,
    positionX = 50,
    positionY = 50,
    scale = 1,
    size = 120,
    className,
    style,
    ...rest
}, ref) => {
    const classes = useStyles();
    const [isLandscape, setIsLandscape] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (src) {
            const img = new Image();
            img.onload = () => {
                setIsLandscape(img.naturalWidth >= img.naturalHeight);
                setIsLoaded(true);
            };
            img.src = src;
        } else {
            setIsLoaded(false);
        }
    }, [src]);

    if (!src) {
        return (
            <Avatar
                ref={ref as any}
                className={className}
                name={name}
                size={size as any} // Cast to any because FluentUI size types are specific numbers
                style={{ cursor: rest.onClick ? 'pointer' : 'default', ...style }}
                {...(rest as any)}
            />
        );
    }

    // Logic: 
    // If Landscape (W >= H): Height fits (100%), so we scale height. Width is auto.
    // background-size: auto ${scale * 100}%
    // If Portrait (H > W): Width fits (100%), so we scale width. Height is auto.
    // background-size: ${scale * 100}% auto

    const currentScale = scale ?? 1;
    const backgroundSize = isLandscape
        ? `auto ${currentScale * 100}%`
        : `${currentScale * 100}% auto`;

    return (
        <div
            ref={ref}
            className={`${classes.container} ${className || ''}`}
            style={{
                width: `${size}px`,
                height: `${size}px`,
                cursor: rest.onClick ? 'pointer' : 'default',
                ...style
            }}
            {...rest}
            role={rest.onClick ? 'button' : undefined}
            tabIndex={rest.onClick ? 0 : undefined}
        >
            {isLoaded && (
                <div
                    className={classes.image}
                    style={{
                        backgroundImage: `url(${src})`,
                        backgroundSize: backgroundSize,
                        backgroundPosition: `${positionX ?? 50}% ${positionY ?? 50}%`,
                    }}
                />
            )}
            {!isLoaded && (
                <Avatar
                    className={className}
                    name={name}
                    size={size as any}
                />
            )}
        </div>
    );
});

export default PositionedAvatar;
