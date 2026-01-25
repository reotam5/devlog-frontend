import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Slider,
    makeStyles,
    shorthands,
    tokens,
} from "@fluentui/react-components";
import { ZoomIn24Regular, ZoomOut24Regular } from "@fluentui/react-icons";
import React, { useRef, useState, useEffect, useCallback } from "react";

// For avatar, we want a square aspect ratio (1:1)
const AVATAR_SIZE = 400; // Reference size
const AVATAR_ASPECT_RATIO = 1;

const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("16px"),
    },
    editorWrapper: {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: tokens.colorNeutralBackground3,
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        ...shorthands.padding("16px"),
        minHeight: "300px", // Increased height for avatar editor
        ...shorthands.overflow("hidden"),
    },
    cropArea: {
        position: "relative",
        width: "100%",
        maxWidth: `${AVATAR_SIZE}px`,
        aspectRatio: `${AVATAR_ASPECT_RATIO}`,
        ...shorthands.overflow("hidden"),
        ...shorthands.borderRadius("50%"), // Circular crop area for avatar
        boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.5)",
        cursor: "move",
    },
    imageContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
    },
    image: {
        position: "absolute",
        userSelect: "none",
        pointerEvents: "none",
        maxWidth: "none",
        maxHeight: "none",
    },
    controls: {
        display: "flex",
        ...shorthands.gap("16px"),
        alignItems: "center",
        justifyContent: "center",
    },
    zoomControl: {
        display: "flex",
        ...shorthands.gap("8px"),
        alignItems: "center",
        minWidth: "200px",
    },
    hint: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
        textAlign: "center",
    },
    stats: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
        textAlign: "center",
    },
});

interface AvatarPositionDialogProps {
    avatarImage: string;
    initialX?: number;
    initialY?: number;
    initialScale?: number;
    onSave: (x: number, y: number, scale: number) => void;
    onCancel: () => void;
    children: React.ReactElement;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const AvatarPositionDialog: React.FC<AvatarPositionDialogProps> = ({
    avatarImage,
    initialX = 50,
    initialY = 50,
    initialScale = 1,
    onSave,
    onCancel,
    children,
    open,
    onOpenChange,
}) => {
    const classes = useStyles();
    const cropAreaRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);
    const dragStartRef = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });

    // Image natural dimensions
    const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
    const [imageLoaded, setImageLoaded] = useState(false);

    // Crop area dimensions (responsive)
    const [cropSize, setCropSize] = useState({ width: 0, height: 0 });

    // Scale: how much to scale the image
    const [scale, setScale] = useState(initialScale);

    // Position: percentage (0-100)
    const [positionX, setPositionX] = useState(initialX);
    const [positionY, setPositionY] = useState(initialY);

    // For cursor display
    const [isDraggingState, setIsDraggingState] = useState(false);

    // Store current values in refs
    const stateRef = useRef({ positionX, positionY, cropSize, imageSize, scale });
    stateRef.current = { positionX, positionY, cropSize, imageSize, scale };

    // Track crop area size
    useEffect(() => {
        if (!open) return;

        const cropArea = cropAreaRef.current;
        if (!cropArea) return;

        const updateSize = () => {
            setCropSize({
                width: cropArea.clientWidth,
                height: cropArea.clientHeight,
            });
        };

        updateSize();

        const resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(cropArea);

        return () => resizeObserver.disconnect();
    }, [open]);

    // Calculate transforms
    const getImageTransform = useCallback((state = stateRef.current) => {
        const { imageSize, cropSize, scale, positionX, positionY } = state;

        if (!imageSize.width || !imageSize.height || !cropSize.width || !cropSize.height) {
            return { width: 0, height: 0, x: 0, y: 0 };
        }

        const imageAspect = imageSize.width / imageSize.height;
        const cropAspect = cropSize.width / cropSize.height;

        // Base size: scale image to cover the crop area
        let baseWidth: number;
        let baseHeight: number;

        if (imageAspect > cropAspect) {
            // Image is wider - fit by height
            baseHeight = cropSize.height;
            baseWidth = baseHeight * imageAspect;
        } else {
            // Image is taller - fit by width
            baseWidth = cropSize.width;
            baseHeight = baseWidth / imageAspect;
        }

        // Apply scale
        const scaledWidth = baseWidth * scale;
        const scaledHeight = baseHeight * scale;

        // Calculate position based on percentage
        const maxOffsetX = scaledWidth - cropSize.width;
        const maxOffsetY = scaledHeight - cropSize.height;

        // When there's no scrollable distance, center the image
        const x = maxOffsetX > 0 ? -(positionX / 100) * maxOffsetX : -(scaledWidth - cropSize.width) / 2;
        const y = maxOffsetY > 0 ? -(positionY / 100) * maxOffsetY : -(scaledHeight - cropSize.height) / 2;

        return { width: scaledWidth, height: scaledHeight, x, y };
    }, []);

    // Reset state
    useEffect(() => {
        if (open) {
            setPositionX(initialX);
            setPositionY(initialY);
            setScale(initialScale);
            setImageLoaded(false);
            isDraggingRef.current = false;
            setIsDraggingState(false);
        }
    }, [open, initialX, initialY, initialScale]);

    // Load image
    useEffect(() => {
        if (open && avatarImage) {
            const img = new Image();
            img.onload = () => {
                setImageSize({ width: img.naturalWidth, height: img.naturalHeight });
                setImageLoaded(true);
            };
            img.src = avatarImage;
        }
    }, [open, avatarImage]);

    // Mouse handlers
    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDraggingRef.current) return;

        const state = stateRef.current;
        const dragStart = dragStartRef.current;

        if (!state.cropSize.width || !state.cropSize.height) return;

        const transform = getImageTransform(state);
        const maxOffsetX = transform.width - state.cropSize.width;
        const maxOffsetY = transform.height - state.cropSize.height;

        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;

        const newImgX = dragStart.imgX + deltaX;
        const newImgY = dragStart.imgY + deltaY;

        let newPctX = state.positionX;
        let newPctY = state.positionY;

        if (maxOffsetX > 0) {
            newPctX = Math.max(0, Math.min(100, (-newImgX / maxOffsetX) * 100));
        }
        if (maxOffsetY > 0) {
            newPctY = Math.max(0, Math.min(100, (-newImgY / maxOffsetY) * 100));
        }

        setPositionX(Math.round(newPctX));
        setPositionY(Math.round(newPctY));
    }, [getImageTransform]);

    const handleMouseUp = useCallback(() => {
        isDraggingRef.current = false;
        setIsDraggingState(false);
    }, []);

    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        const transform = getImageTransform();
        isDraggingRef.current = true;
        setIsDraggingState(true);
        dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            imgX: transform.x,
            imgY: transform.y,
        };
    };

    // Listeners
    useEffect(() => {
        if (!open) {
            isDraggingRef.current = false;
            setIsDraggingState(false);
            return;
        }

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
            isDraggingRef.current = false;
        };
    }, [open, handleMouseMove, handleMouseUp]);

    const handleScaleChange = (_: unknown, data: { value: number }) => {
        setScale(data.value);
    };

    const handleSave = () => {
        onSave(positionX, positionY, scale);
    };

    const transform = getImageTransform();

    const handleOpenChange = (_: unknown, data: { open: boolean }) => {
        if (!data.open) {
            onCancel();
        }
        onOpenChange(data.open);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange} modalType="modal">
            <DialogTrigger disableButtonEnhancement>
                {children}
            </DialogTrigger>
            <DialogSurface style={{ maxWidth: "600px", width: "100%" }}>
                <DialogBody>
                    <DialogTitle>Position Profile Picture</DialogTitle>
                    <DialogContent className={classes.container}>
                        <div className={classes.hint}>
                            Drag to reposition your profile picture
                        </div>

                        <div className={classes.editorWrapper}>
                            <div
                                ref={cropAreaRef}
                                className={classes.cropArea}
                                onMouseDown={handleMouseDown}
                                style={{ cursor: isDraggingState ? "grabbing" : "grab" }}
                            >
                                <div className={classes.imageContainer}>
                                    {imageLoaded && (
                                        <img
                                            src={avatarImage}
                                            alt="Avatar preview"
                                            className={classes.image}
                                            draggable={false}
                                            style={{
                                                width: `${transform.width}px`,
                                                height: `${transform.height}px`,
                                                transform: `translate(${transform.x}px, ${transform.y}px)`,
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className={classes.controls}>
                            <ZoomOut24Regular />
                            <div className={classes.zoomControl}>
                                <Slider
                                    min={1}
                                    max={3}
                                    step={0.1}
                                    value={scale}
                                    onChange={handleScaleChange}
                                />
                            </div>
                            <ZoomIn24Regular />
                        </div>

                        <div className={classes.stats}>
                            Position: {positionX}%, {positionY}% • Zoom: {Math.round(scale * 100)}%
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <Button appearance="secondary" onClick={onCancel}>
                            Cancel
                        </Button>
                        <Button appearance="primary" onClick={handleSave}>
                            Apply
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};

export default AvatarPositionDialog;
