import { Button, makeStyles, shorthands, tokens } from "@fluentui/react-components";
import { ZoomIn24Regular, ZoomOut24Regular } from "@fluentui/react-icons";
import React, { useRef, useState, useEffect } from "react";

const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("12px"),
    },
    editorContainer: {
        position: "relative",
        width: "100%",
        height: "300px",
        ...shorthands.overflow("hidden"),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        backgroundColor: tokens.colorNeutralBackground3,
        cursor: "move",
    },
    imageContainer: {
        position: "absolute",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: "100%",
        height: "auto",
        userSelect: "none",
        pointerEvents: "none",
    },
    controls: {
        display: "flex",
        ...shorthands.gap("8px"),
        alignItems: "center",
    },
    label: {
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },
    hint: {
        fontSize: tokens.fontSizeBase200,
        color: tokens.colorNeutralForeground3,
    },
});

interface BannerPositionEditorProps {
    bannerImage: string;
    position: number; // 0-100
    onPositionChange: (position: number) => void;
}

const BannerPositionEditor: React.FC<BannerPositionEditorProps> = ({
    bannerImage,
    position,
    onPositionChange,
}) => {
    const classes = useStyles();
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [dragStart, setDragStart] = useState({ y: 0, initialPosition: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart({
            y: e.clientY,
            initialPosition: position,
        });
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging || !containerRef.current) return;

        const containerHeight = containerRef.current.clientHeight;
        const deltaY = e.clientY - dragStart.y;
        const deltaPercent = (deltaY / containerHeight) * 100;

        const newPosition = Math.max(0, Math.min(100, dragStart.initialPosition + deltaPercent));
        onPositionChange(Math.round(newPosition));
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
            return () => {
                window.removeEventListener("mousemove", handleMouseMove);
                window.removeEventListener("mouseup", handleMouseUp);
            };
        }
    }, [isDragging, dragStart]);

    const handleZoomIn = () => {
        setZoom((prev) => Math.min(prev + 0.1, 2));
    };

    const handleZoomOut = () => {
        setZoom((prev) => Math.max(prev - 0.1, 0.5));
    };

    return (
        <div className={classes.container}>
            <div className={classes.label}>Banner Position</div>
            <div className={classes.hint}>
                Drag to reposition • Zoom to adjust fit
            </div>

            <div
                ref={containerRef}
                className={classes.editorContainer}
                onMouseDown={handleMouseDown}
                style={{ cursor: isDragging ? "grabbing" : "grab" }}
            >
                <div
                    className={classes.imageContainer}
                    style={{
                        transform: `translateY(${-position}%) scale(${zoom})`,
                        transition: isDragging ? "none" : "transform 0.2s ease",
                    }}
                >
                    <img
                        src={bannerImage}
                        alt="Banner preview"
                        className={classes.image}
                        draggable={false}
                    />
                </div>
            </div>

            <div className={classes.controls}>
                <Button
                    icon={<ZoomOut24Regular />}
                    appearance="subtle"
                    onClick={handleZoomOut}
                    disabled={zoom <= 0.5}
                >
                    Zoom Out
                </Button>
                <Button
                    icon={<ZoomIn24Regular />}
                    appearance="subtle"
                    onClick={handleZoomIn}
                    disabled={zoom >= 2}
                >
                    Zoom In
                </Button>
                <div style={{ marginLeft: "auto", fontSize: "12px", color: tokens.colorNeutralForeground3 }}>
                    Position: {position}% • Zoom: {(zoom * 100).toFixed(0)}%
                </div>
            </div>
        </div>
    );
};

export default BannerPositionEditor;
