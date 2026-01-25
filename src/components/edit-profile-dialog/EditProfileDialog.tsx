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
  Textarea,
  type JSXElement,
  Spinner,
  Field,
  makeStyles,
  shorthands,
  tokens,
} from "@fluentui/react-components";
import { Image24Regular } from "@fluentui/react-icons";
import { useMutation } from "@apollo/client/react";
import React, { useState, useEffect } from "react";
import { updateUserMutation } from "../../helpers/graphql/mutations";
import { MeDocument, UserDocument } from "../../helpers/graphql/generated/graphql";
import BannerImage from "../banner-image/BannerImage";
import BannerPositionDialog from "../banner-position-dialog/BannerPositionDialog";
import AvatarPositionDialog from "../avatar-position-dialog/AvatarPositionDialog";
import PositionedAvatar from "../positioned-avatar/PositionedAvatar";
import { fileToBase64 } from "../../helpers/utils/imageUtils";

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
  bannerPreview: {
    position: "relative",
    width: "100%",
    aspectRatio: "6 / 1", // Match profile page banner aspect ratio (1200x200)
    ...shorthands.borderRadius(tokens.borderRadiusMedium),
    ...shorthands.overflow("hidden"),
    backgroundColor: tokens.colorNeutralBackground3,
    cursor: "pointer",
    ...shorthands.border("2px", "solid", "transparent"),
    "&:hover": {
      ...shorthands.borderColor(tokens.colorBrandStroke1),
    },
  },
  repositionHint: {
    position: "absolute",
    bottom: "8px",
    right: "8px",
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForegroundOnBrand,
    backgroundColor: tokens.colorBrandBackground,
    ...shorthands.padding("4px", "8px"),
    ...shorthands.borderRadius(tokens.borderRadiusSmall),
  },
});

interface EditProfileDialogProps {
  children: JSXElement;
  currentUser: {
    id: string;
    name: string;
    username?: string | null;
    bio?: string | null;
    picture?: string | null;
    avatarPosition?: number | null;
    avatarPositionX?: number | null;
    avatarScale?: number | null;
    banner?: string | null;
    bannerPosition?: number | null;
    bannerPositionX?: number | null;
    bannerScale?: number | null;
  };
}

const EditProfileDialog: React.FC<EditProfileDialogProps> = ({
  children,
  currentUser,
}) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [username, setUsername] = useState(currentUser.username || "");
  const [bio, setBio] = useState(currentUser.bio || "");
  const [picture, setPicture] = useState<string | null>(currentUser.picture || null);
  const [avatarPosition, setAvatarPosition] = useState(currentUser.avatarPosition ?? 50);
  const [avatarPositionX, setAvatarPositionX] = useState(currentUser.avatarPositionX ?? 50);
  const [avatarScale, setAvatarScale] = useState(currentUser.avatarScale ?? 1);
  const [banner, setBanner] = useState<string | null>(currentUser.banner || null);
  const [bannerPosition, setBannerPosition] = useState(currentUser.bannerPosition ?? 50);
  const [bannerPositionX, setBannerPositionX] = useState(currentUser.bannerPositionX ?? 50);
  const [bannerScale, setBannerScale] = useState(currentUser.bannerScale ?? 1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName(currentUser.name);
      setUsername(currentUser.username || "");
      setBio(currentUser.bio || "");
      setPicture(currentUser.picture || null);
      setAvatarPosition(currentUser.avatarPosition ?? 50);
      setAvatarPositionX(currentUser.avatarPositionX ?? 50);
      setAvatarScale(currentUser.avatarScale ?? 1);
      setBanner(currentUser.banner || null);
      setBannerPosition(currentUser.bannerPosition ?? 50);
      setBannerPositionX(currentUser.bannerPositionX ?? 50);
      setBannerScale(currentUser.bannerScale ?? 1);
    }
  }, [currentUser, open]);

  // Banner positioning dialog state
  const [showBannerPositionDialog, setShowBannerPositionDialog] = useState(false);
  const [showAvatarPositionDialog, setShowAvatarPositionDialog] = useState(false);

  const [updateUser, { loading }] = useMutation(updateUserMutation, {
    refetchQueries: [
      { query: MeDocument },
      { query: UserDocument, variables: { userId: currentUser.id } }
    ],
    onCompleted: () => {
      setOpen(false);
      setError(null);
    },
    onError: (err) => {
      setError(err.message || "Failed to update profile");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    try {
      await updateUser({
        variables: {
          request: {
            id: currentUser.id,
            name: name.trim(),
            username: username.trim() || null,
            bio: bio.trim() === '' ? null : bio.trim(),
            picture: picture,
            avatarPosition: avatarPosition,
            avatarPositionX: avatarPositionX,
            avatarScale: avatarScale,
            banner: banner,
            bannerPosition: bannerPosition,
            bannerPositionX: bannerPositionX,
            bannerScale: bannerScale,
          },
        },
      });
    } catch (err: unknown) {
      // Error is handled by onError callback
      console.error("Error updating profile:", err);
    }
  };

  const handleAvatarChange = (base64: string | null) => {
    if (base64) {
      setPicture(base64);
      setAvatarPosition(50);
      setAvatarPositionX(50);
      setAvatarScale(1);
      setShowAvatarPositionDialog(true);
    } else {
      setPicture(null);
      setAvatarPosition(50);
      setAvatarPositionX(50);
      setAvatarScale(1);
    }
  };

  const handleAvatarSave = (x: number, y: number, scale: number) => {
    setAvatarPositionX(x);
    setAvatarPosition(y);
    setAvatarScale(scale);
    setShowAvatarPositionDialog(false);
  };

  const handleBannerChange = (base64: string | null) => {
    if (base64) {
      // Set the banner and show positioning dialog immediately for new image
      setBanner(base64);
      setBannerPosition(50);
      setBannerPositionX(50);
      setBannerScale(1);
      setShowBannerPositionDialog(true);
    } else {
      // Remove banner
      setBanner(null);
      setBannerPosition(50);
      setBannerPositionX(50);
      setBannerScale(1);
    }
  };

  const handleBannerSave = (x: number, y: number, scale: number) => {
    setBannerPositionX(x);
    setBannerPosition(y);
    setBannerScale(scale);
    setShowBannerPositionDialog(false);
  };


  return (
    <>
      <Dialog open={open} onOpenChange={(_, data) => setOpen(data.open)} modalType="modal">
        <DialogTrigger disableButtonEnhancement>{children}</DialogTrigger>
        <DialogSurface style={{ maxWidth: "600px" }}>
          <form onSubmit={handleSubmit}>
            <DialogBody>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogContent className={classes.content}>
                {error && <div className={classes.error}>{error}</div>}

                {/* Profile Picture section with preview and upload */}
                <div style={{ marginBottom: "16px" }}>
                  <div style={{ fontSize: tokens.fontSizeBase300, fontWeight: tokens.fontWeightSemibold, marginBottom: "8px" }}>
                    Profile Picture
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {picture ? (
                      <AvatarPositionDialog
                        open={showAvatarPositionDialog}
                        onOpenChange={setShowAvatarPositionDialog}
                        avatarImage={picture}
                        initialX={avatarPositionX}
                        initialY={avatarPosition}
                        initialScale={avatarScale}
                        onSave={handleAvatarSave}
                        onCancel={() => setShowAvatarPositionDialog(false)}
                      >
                        <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                          <PositionedAvatar
                            src={picture}
                            positionX={avatarPositionX}
                            positionY={avatarPosition}
                            scale={avatarScale}
                            size={100}
                            onClick={() => { }} // Just to show pointer
                            className={""}
                          />

                          <div style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(0,0,0,0.3)',
                            color: 'white',
                            opacity: 0,
                            transition: 'opacity 0.2s',
                            zIndex: 1,
                            cursor: 'pointer',
                            ':hover': { opacity: 1 }
                          } as React.CSSProperties}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
                          >
                            Edit
                          </div>
                        </div>
                      </AvatarPositionDialog>
                    ) : (
                      <div
                        onClick={() => document.getElementById('avatar-upload')?.click()}
                        style={{
                          width: '100px',
                          height: '100px',
                          borderRadius: '50%',
                          backgroundColor: tokens.colorNeutralBackground3,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          border: `1px dashed ${tokens.colorNeutralStroke1}`,
                        }}
                      >
                        <Image24Regular />
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <Button size="small" appearance="secondary" onClick={() => document.getElementById('avatar-upload')?.click()}>
                        Upload New Picture
                      </Button>
                      {picture && (
                        <Button size="small" appearance="secondary" onClick={() => handleAvatarChange(null)}>
                          Remove Picture
                        </Button>
                      )}
                    </div>
                  </div>

                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const base64 = await fileToBase64(file);
                        handleAvatarChange(base64);
                      }
                    }}
                  />
                </div>

                {/* Banner section with preview and upload */}
                <div>
                  <div style={{ fontSize: tokens.fontSizeBase300, fontWeight: tokens.fontWeightSemibold, marginBottom: "8px" }}>
                    Banner Image
                  </div>
                  {banner ? (
                    <div>
                      <BannerPositionDialog
                        open={showBannerPositionDialog}
                        onOpenChange={setShowBannerPositionDialog}
                        bannerImage={banner}
                        initialX={bannerPositionX}
                        initialY={bannerPosition}
                        initialScale={bannerScale}
                        onSave={handleBannerSave}
                        onCancel={() => setShowBannerPositionDialog(false)}
                      >
                        <div
                          className={classes.bannerPreview}
                          tabIndex={0}
                          role="button"
                          aria-label="Position banner"
                        >
                          <BannerImage
                            src={banner}
                            alt="Banner preview"
                            positionX={bannerPositionX}
                            positionY={bannerPosition}
                            scale={bannerScale}
                          />
                          <div className={classes.repositionHint}>
                            Click to reposition
                          </div>
                        </div>
                      </BannerPositionDialog>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <Button appearance="secondary" onClick={() => document.getElementById('banner-upload')?.click()}>
                          Change Image
                        </Button>
                        <Button appearance="secondary" onClick={() => handleBannerChange(null)}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => document.getElementById('banner-upload')?.click()}
                      style={{
                        border: `2px dashed ${tokens.colorNeutralStroke1}`,
                        borderRadius: tokens.borderRadiusMedium,
                        padding: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        backgroundColor: tokens.colorNeutralBackground1,
                      }}
                    >
                      <Image24Regular />
                      <div>Click to upload banner image</div>
                    </div>
                  )}
                  <input
                    id="banner-upload"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const base64 = await fileToBase64(file);
                        handleBannerChange(base64);
                      }
                    }}
                  />
                </div>

                <Field label="Name" required>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    disabled={loading}
                  />
                </Field>

                <Field label="Username">
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    disabled={loading}
                  />
                </Field>

                <Field label="Bio">
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself"
                    rows={3}
                    disabled={loading}
                  />
                </Field>
              </DialogContent>
              <DialogActions>
                <DialogTrigger disableButtonEnhancement>
                  <Button appearance="secondary" disabled={loading}>
                    Cancel
                  </Button>
                </DialogTrigger>
                <Button type="submit" appearance="primary" disabled={loading}>
                  {loading ? <Spinner size="tiny" /> : "Save"}
                </Button>
              </DialogActions>
            </DialogBody>
          </form>
        </DialogSurface>
      </Dialog>
    </>
  );
};

export default EditProfileDialog;
