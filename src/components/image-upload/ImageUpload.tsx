import { Button, makeStyles, shorthands, tokens } from "@fluentui/react-components";
import { ArrowUpload24Regular, Image24Regular } from "@fluentui/react-icons";
import React, { useRef, useState } from "react";
import { fileToBase64, validateImageFile, validateImageSize, compressImage } from "../../helpers/utils/imageUtils";

const useStyles = makeStyles({
    container: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap("8px"),
    },
    uploadArea: {
        ...shorthands.border("2px", "dashed", tokens.colorNeutralStroke1),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        ...shorthands.padding("24px"),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        ...shorthands.gap("12px"),
        cursor: "pointer",
        backgroundColor: tokens.colorNeutralBackground1,
        ...shorthands.transition("all", "0.2s"),
        "&:hover": {
            backgroundColor: tokens.colorNeutralBackground1Hover,
            ...shorthands.borderColor(tokens.colorBrandStroke1),
        },
    },
    preview: {
        width: "100%",
        maxHeight: "200px",
        objectFit: "cover",
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
    },
    error: {
        color: tokens.colorPaletteRedForeground1,
        fontSize: tokens.fontSizeBase200,
    },
    label: {
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },
});

interface ImageUploadProps {
    onImageChange: (base64: string | null) => void;
    currentImage?: string | null;
    type: "profile" | "banner";
    label: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    onImageChange,
    currentImage,
    type,
    label,
}) => {
    const classes = useStyles();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(currentImage || null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const maxSize = type === "profile" ? 2 : 5; // MB

    const handleFileSelect = async (file: File) => {
        setError(null);
        setLoading(true);

        // Validate file type
        if (!validateImageFile(file)) {
            setError("Please select a valid image file (JPEG, PNG, GIF, or WebP)");
            setLoading(false);
            return;
        }

        // Validate file size
        if (!validateImageSize(file, maxSize)) {
            setError(`File size must be less than ${maxSize}MB`);
            setLoading(false);
            return;
        }

        try {
            const base64 = await fileToBase64(file);

            // Compress image to reduce size
            const maxWidth = type === "profile" ? 800 : 1920;
            const compressed = await compressImage(base64, maxWidth);

            setPreview(compressed);
            onImageChange(compressed);
        } catch (err) {
            setError("Failed to process image");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    return (
        <div className={classes.container}>
            <div className={classes.label}>{label}</div>
            <div
                className={classes.uploadArea}
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileInputChange}
                    style={{ display: "none" }}
                />
                {preview ? (
                    <img src={preview} alt="Preview" className={classes.preview} />
                ) : (
                    <>
                        <Image24Regular />
                        <div>Click or drag to upload</div>
                        <div style={{ fontSize: "12px", color: tokens.colorNeutralForeground3 }}>
                            Max size: {maxSize}MB
                        </div>
                    </>
                )}
            </div>
            {error && <div className={classes.error}>{error}</div>}
            {loading && <div>Processing...</div>}
            {preview && (
                <div style={{ display: "flex", gap: "8px" }}>
                    <Button
                        appearance="secondary"
                        icon={<ArrowUpload24Regular />}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleClick();
                        }}
                    >
                        Change Image
                    </Button>
                    <Button
                        appearance="secondary"
                        onClick={(e) => {
                            e.stopPropagation();
                            setPreview(null);
                            onImageChange(null);
                        }}
                    >
                        Remove
                    </Button>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
