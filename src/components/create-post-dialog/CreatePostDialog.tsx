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
    Tag,
    TagPicker,
    TagPickerControl,
    TagPickerGroup,
    TagPickerInput,
    TagPickerList,
    TagPickerOption,
    type TagPickerProps,
} from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { usePostNewPage } from "../post-new-page/usePostNewPage";

interface CreatePostDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const CreatePostDialog = ({ open, onOpenChange }: CreatePostDialogProps) => {
    const { t } = useTranslation();
    const {
        title,
        setTitle,
        onClickCreate,
        tags,
        selectedTagIds,
        setSelectedTagIds,
    } = usePostNewPage();

    const onOptionSelect: TagPickerProps["onOptionSelect"] = (_, data) => {
        setSelectedTagIds(data.selectedOptions.map((opt) => Number(opt)));
    };

    const handleCreate = async () => {
        await onClickCreate();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={(_, data) => onOpenChange(data.open)}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{t("page.postnew.title")}</DialogTitle>
                    <DialogContent>
                        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                            <Input
                                placeholder={t("page.postnew.title.placeholder")}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                autoFocus
                                maxLength={100}
                            />

                            <TagPicker
                                onOptionSelect={onOptionSelect}
                                selectedOptions={selectedTagIds.map((id) => id.toString())}
                            >
                                <TagPickerControl>
                                    <TagPickerGroup>
                                        {selectedTagIds.map((id) => (
                                            <Tag key={id} shape="rounded" value={id.toString()}>
                                                {tags.find((t) => t.id === id)?.name}
                                            </Tag>
                                        ))}
                                    </TagPickerGroup>
                                    <TagPickerInput placeholder="Select tags" />
                                </TagPickerControl>
                                <TagPickerList>
                                    {tags.map((tag) => (
                                        <TagPickerOption key={tag.id} value={tag.id.toString()}>
                                            {tag.name}
                                        </TagPickerOption>
                                    ))}
                                </TagPickerList>
                            </TagPicker>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <DialogTrigger disableButtonEnhancement>
                            <Button appearance="secondary">Close</Button>
                        </DialogTrigger>
                        <Button
                            appearance="primary"
                            onClick={handleCreate}
                            disabled={!title.trim()}
                        >
                            {t("page.postnew.button.create")}
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};

export default CreatePostDialog;
