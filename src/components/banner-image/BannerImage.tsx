import { makeStyles, shorthands } from "@fluentui/react-components";
import React, { useState, useEffect, useCallback } from "react";

const useStyles = makeStyles({
    container: {
        position: "relative",
        width: "100%",
        height: "100%",
        ...shorthands.overflow("hidden"),
    },
    image: {
        position: "absolute",
        userSelect: "none",
        pointerEvents: "none",
        maxWidth: "none",
        maxHeight: "none",
    },
});

interface BannerImageProps {
    src: string;
    alt?: string;
    positionX?: number; // 0-100, default 50
    positionY?: number; // 0-100, default 50
    scale?: number; // 1-3, default 1
    className?: string;
}

/**
 * BannerImage displays a banner image with precise positioning.
 * 
 * The position values (0-100) represent where along the scrollable
 * distance the image should be positioned:
 * - 0% = left/top edge of image visible
 * - 50% = center of image visible
 * - 100% = right/bottom edge of image visible
 * 
 * Scale zooms the image (1 = fit to cover, higher = zoomed in).
 */
const BannerImage: React.FC<BannerImageProps> = ({
    src,
    alt = "Banner",
    positionX = 50,
    positionY = 50,
    scale = 1,
    className,
}) => {
    const classes = useStyles();
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
    const [imageLoaded, setImageLoaded] = useState(false);
    const containerRef = React.useRef<HTMLDivElement>(null);

    // Load image to get natural dimensions
    useEffect(() => {
        setImageLoaded(false);
        const img = new Image();
        img.onload = () => {
            setImageSize({ width: img.naturalWidth, height: img.naturalHeight });
            setImageLoaded(true);
        };
        img.src = src;
    }, [src]);

    // Track container size
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const updateSize = () => {
            setContainerSize({
                width: container.clientWidth,
                height: container.clientHeight,
            });
        };

        updateSize();

        const resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(container);

        return () => resizeObserver.disconnect();
    }, []);

    // Calculate image transform to match editor behavior
    const getImageTransform = useCallback(() => {
        if (!imageSize.width || !imageSize.height || !containerSize.width || !containerSize.height) {
            return { width: 0, height: 0, x: 0, y: 0 };
        }

        const imageAspect = imageSize.width / imageSize.height;
        const containerAspect = containerSize.width / containerSize.height;

        // Base size: scale image to cover the container
        let baseWidth: number;
        let baseHeight: number;

        if (imageAspect > containerAspect) {
            // Image is wider - fit by height
            baseHeight = containerSize.height;
            baseWidth = baseHeight * imageAspect;
        } else {
            // Image is taller - fit by width
            baseWidth = containerSize.width;
            baseHeight = baseWidth / imageAspect;
        }

        // Apply scale
        const scaledWidth = baseWidth * scale;
        const scaledHeight = baseHeight * scale;

        // Calculate position based on percentage
        // At 0%: left/top edge of image aligns with left/top edge of container
        // At 100%: right/bottom edge of image aligns with right/bottom edge of container
        const maxOffsetX = scaledWidth - containerSize.width;
        const maxOffsetY = scaledHeight - containerSize.height;

        // When there's no scrollable distance, center the image
        // Otherwise, use the position percentage
        const x = maxOffsetX > 0 ? -(positionX / 100) * maxOffsetX : -(scaledWidth - containerSize.width) / 2;
        const y = maxOffsetY > 0 ? -(positionY / 100) * maxOffsetY : -(scaledHeight - containerSize.height) / 2;

        return { width: scaledWidth, height: scaledHeight, x, y };
    }, [imageSize, containerSize, scale, positionX, positionY]);

    const transform = getImageTransform();

    return (
        <div ref={containerRef} className={`${classes.container} ${className || ""}`}>
            {imageLoaded && transform.width > 0 && (
                <img
                    src={src}
                    alt={alt}
                    className={classes.image}
                    style={{
                        width: `${transform.width}px`,
                        height: `${transform.height}px`,
                        transform: `translate(${transform.x}px, ${transform.y}px)`,
                    }}
                />
            )}
        </div>
    );
};

export default BannerImage;
